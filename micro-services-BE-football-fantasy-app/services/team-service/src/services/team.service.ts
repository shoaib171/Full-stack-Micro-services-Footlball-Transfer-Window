
import { pool } from "../db/pool.js";
import { NotFoundError, UnauthorizedError, ConflictError } from "../utils/http-errors.js";

export type Team = {
  id: string;
  owner_id: string;
  name: string;
  budget: string;
  created_at: string;
  updated_at: string;
};

export async function createTeam(ownerId: string, name: string, budget?: number) {
  const b = typeof budget === "number" ? budget : 0;
  const { rows } = await pool.query<Team>(
    `INSERT INTO teams (owner_id, name, budget)
     VALUES ($1::uuid, $2, $3)
     RETURNING *`,
    [ownerId, name, b]
  );
  return rows[0];
}

export async function getTeam(id: string) {
  const { rows } = await pool.query<Team>(`SELECT * FROM teams WHERE id = $1::uuid`, [id]);
  return rows[0] ?? null;
}

export async function listTeams(ownerId?: string, limit = 20, offset = 0) {
  if (ownerId) {
    const { rows } = await pool.query<Team>(
      `SELECT * FROM teams
       WHERE owner_id = $1::uuid
       ORDER BY created_at DESC
       LIMIT $2 OFFSET $3`,
      [ownerId, limit, offset]
    );
    return rows;
  }
  const { rows } = await pool.query<Team>(
    `SELECT * FROM teams
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return rows;
}

export async function updateTeam(id: string, ownerId: string, patch: { name?: string; budget?: number }) {
  const current = await getTeam(id);
  if (!current) throw new NotFoundError("team_not_found");
  if (current.owner_id !== ownerId) throw new UnauthorizedError("not_owner");

  const name = patch.name ?? current.name;
  const budget = typeof patch.budget === "number" ? patch.budget : Number(current.budget);

  const { rows } = await pool.query<Team>(
    `UPDATE teams SET name = $1, budget = $2
     WHERE id = $3::uuid
     RETURNING *`,
    [name, budget, id]
  );
  return rows[0];
}

export async function deleteTeam(id: string, ownerId: string) {
  const t = await getTeam(id);
  if (!t) throw new NotFoundError("team_not_found");
  if (t.owner_id !== ownerId) throw new UnauthorizedError("not_owner");
  await pool.query(`DELETE FROM teams WHERE id = $1::uuid`, [id]);
}

export async function addPlayer(teamId: string, ownerId: string, playerId: string) {
  const t = await getTeam(teamId);
  if (!t) throw new NotFoundError("team_not_found");
  if (t.owner_id !== ownerId) throw new UnauthorizedError("not_owner");

  try {
    await pool.query(
      `INSERT INTO team_players (team_id, player_id)
       VALUES ($1::uuid, $2::uuid)`,
      [teamId, playerId]
    );
  } catch (_e: any) {
    throw new ConflictError("player_already_added");
  }
  return { teamId, playerId };
}

export async function removePlayer(teamId: string, ownerId: string, playerId: string) {
  const t = await getTeam(teamId);
  if (!t) throw new NotFoundError("team_not_found");
  if (t.owner_id !== ownerId) throw new UnauthorizedError("not_owner");

  const res = await pool.query(
    `DELETE FROM team_players
     WHERE team_id = $1::uuid AND player_id = $2::uuid`,
    [teamId, playerId]
  );
  if (res.rowCount === 0) throw new NotFoundError("player_not_in_team");
  return { teamId, playerId };
}

// ---- Players listing (no added_at column) ----
type Player = { id: string; name: string; position: 'GK' | 'DEF' | 'MID' | 'ATT' };

// src/services/team.service.ts
export async function listPlayers(teamId: string) {
  const { rows } = await pool.query(
    `SELECT p.id, p.name, p.position
     FROM team_players tp
     JOIN players p ON p.id = tp.player_id
     WHERE tp.team_id = $1::uuid
     ORDER BY p.position, p.name`,
    [teamId]
  );
  return rows ?? [];
}



export async function addPlayerInternal(teamId: string, playerId: string) {
  await pool.query(
    `INSERT INTO team_players (team_id, player_id) VALUES ($1::uuid, $2::uuid)`,
    [teamId, playerId]
  );
  return { teamId, playerId };
}

export async function removePlayerInternal(teamId: string, playerId: string) {
  await pool.query(
    `DELETE FROM team_players WHERE team_id = $1::uuid AND player_id = $2::uuid`,
    [teamId, playerId]
  );
  return { teamId, playerId };
}

export async function patchBudgetInternal(id: string, newBudget: number) {
  const { rows } = await pool.query<Team>(
    `UPDATE teams SET budget = $1 WHERE id = $2::uuid RETURNING *`,
    [newBudget, id]
  );
  return rows[0];
}

