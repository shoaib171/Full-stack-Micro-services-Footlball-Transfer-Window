import { pool } from '../db/pool.js';
import { randomUUID } from 'crypto';
import { logger } from '../config/logger.js';

const INITIAL_BUDGET = 5_000_000; // $5m

type Position = 'GK' | 'DEF' | 'MID' | 'ATT';

function generateName(prefix: string, i: number) {
  return `${prefix} Player ${i}`;
}

function makePlayers(): Array<{ id: string; name: string; position: Position }> {
  const players: Array<{ id: string; name: string; position: Position }> = [];
  const plan: Array<[Position, number, string]> = [
    ['GK', 3, 'GK'],
    ['DEF', 6, 'DEF'],
    ['MID', 6, 'MID'],
    ['ATT', 5, 'ATT'],
  ];
  for (const [pos, count, tag] of plan) {
    for (let i = 1; i <= count; i++) {
      players.push({ id: randomUUID(), name: generateName(tag, i), position: pos });
    }
  }
  return players;
}

/**
 * Idempotent: if user already has a team, do nothing.
 */
export async function provisionTeamForUser(userId: string, email: string) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // idempotency
    const exist = await client.query<{ id: string }>(
      `SELECT id FROM teams WHERE owner_id=$1 LIMIT 1`,
      [userId]
    );
    if (exist.rowCount) {
      await client.query('ROLLBACK');
      return;
    }

    // create team
    const teamName = `${email.split('@')[0]}'s Team`;
    const team = await client.query<{ id: string }>(
      `INSERT INTO teams (owner_id, name, budget)
       VALUES ($1,$2,$3) RETURNING id`,
      [userId, teamName, INITIAL_BUDGET]
    );
    const teamId = team.rows[0].id;

    // create 20 players + link
    const players = makePlayers();
    for (const p of players) {
      await client.query(
        `INSERT INTO players (id, name, position) VALUES ($1,$2,$3)`,
        [p.id, p.name, p.position]
      );
      await client.query(
        `INSERT INTO team_players (team_id, player_id) VALUES ($1,$2)`,
        [teamId, p.id]
      );
    }

    await client.query('COMMIT');
    logger.info({ userId, teamId }, 'team provisioned with 20 players');
  } catch (err) {
    await client.query('ROLLBACK');
    logger.error({ err }, 'provision failed');
    throw err;
  } finally {
    client.release();
  }
}
