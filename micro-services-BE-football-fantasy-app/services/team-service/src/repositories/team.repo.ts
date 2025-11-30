import { pool } from "../db/pool.js";
import { randomUUID } from "crypto";

export type TeamRow = {
  id: string;
  owner_id: string;
  name: string;
  budget: string;
};

export async function insertTeam(
  ownerId: string,
  name: string,
  budget: number
): Promise<TeamRow> {
  try {
    const id = randomUUID();
    const { rows } = await pool.query(
      `INSERT INTO teams (owner_id, name, budget)
   VALUES ($1, $2, $3)
   RETURNING *`,
      [ownerId, name, budget ?? 0] 
    );
    return rows[0];
  } catch (err: any) {
    if (err?.code === "23505") {
      const e = new Error("team_already_exists") as any;
      e.status = 409;
      e.code = "team_already_exists";
      throw e;
    }
    throw err;
  }
}
