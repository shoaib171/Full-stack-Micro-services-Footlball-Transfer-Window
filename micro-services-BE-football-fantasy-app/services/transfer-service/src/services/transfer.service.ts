import { pool } from '../db/pool.js';
import axios from 'axios';
import { env } from '../config/env.js';
import { randomUUID } from 'crypto';
import { BadRequestError, NotFoundError } from '../utils/http-errors.js';

type Team = { id: string; owner_id: string; name: string; budget: string };

export type TransferRow = {
  id: string;
  seller_team_id: string;
  buyer_team_id: string;
  player_id: string;
  price: string; // numeric→string
  listing_id: string | null;
  occurred_at: string;
};
export async function create(input: {
  seller_team_id: string;
  buyer_team_id: string;
  player_id: string;
  price: number | string;
  listing_id?: string | null;
}) {
  const { rows } = await pool.query<TransferRow>(
    `INSERT INTO transfers (seller_team_id, buyer_team_id, player_id, price, listing_id)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [input.seller_team_id, input.buyer_team_id, input.player_id, input.price, input.listing_id ?? null]
  );
  return rows[0];
}
async function getTeam(teamId: string, jwt?: string): Promise<Team> {
  const r = await axios.get(`${env.TEAM_SERVICE_URL}/teams/${teamId}`, {
    headers: jwt ? { authorization: `Bearer ${jwt}` } : undefined
  });
  return r.data;
}

export async function createTransfer(input: {
  sellerTeamId: string; buyerTeamId: string; playerId: string; price: number;
  listingId?: string | null; requesterSub: string; jwt: string;
}): Promise<TransferRow> {
  const [seller, buyer] = await Promise.all([
    getTeam(input.sellerTeamId, input.jwt),
    getTeam(input.buyerTeamId,  input.jwt),
  ]);
  if (buyer.owner_id !== input.requesterSub) throw new BadRequestError('requester_not_buyer_owner');

  const id = randomUUID();
  const { rows } = await pool.query<TransferRow>(
    `INSERT INTO transfers (id, seller_team_id, buyer_team_id, player_id, price, listing_id)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [id, seller.id, buyer.id, input.playerId, input.price, input.listingId ?? null]
  );
  return rows[0];
}

export async function getTransfer(id: string) {
  const { rows } = await pool.query<TransferRow>(`SELECT * FROM transfers WHERE id=$1`, [id]);
  if (!rows[0]) throw new NotFoundError('transfer_not_found');
  return rows[0];
}

export async function listTransfers(teamId?: string, limit = 50, offset = 0) {
  if (teamId) {
    const { rows } = await pool.query<TransferRow>(
      `SELECT * FROM transfers
       WHERE seller_team_id=$1 OR buyer_team_id=$1
       ORDER BY occurred_at DESC
       LIMIT $2 OFFSET $3`,
      [teamId, limit, offset]
    );
    return rows;
  }
  const { rows } = await pool.query<TransferRow>(
    `SELECT * FROM transfers
     ORDER BY occurred_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return rows;
}
