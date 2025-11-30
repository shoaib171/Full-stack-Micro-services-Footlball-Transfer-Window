import { pool } from "../db/pool.js";
import axios from "axios";
import { env } from "../config/env.js";
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from "../utils/http-errors.js";

type Listing = {
  id: string;
  seller_team_id: string;
  buyer_team_id: string | null;
  player_id: string;
  price: string;
  status: "active" | "sold" | "cancelled";
  seller_team_name: string;
  player_name: string;
  created_at: string;
  updated_at: string;
};

// --------------------------------------------------------
// ✅ Helper functions (with internal vs external headers)
// --------------------------------------------------------

function internalHeaders() {
  return { "x-internal-secret": process.env.TEAM_INTERNAL_SECRET || "" };
}

function jwtHeaders(jwt?: string) {
  return jwt ? { authorization: `Bearer ${jwt}` } : {};
}

async function getTeam(teamId: string, jwt?: string) {
  const r = await axios.get(`${env.TEAM_SERVICE_URL}/teams/${teamId}`, {
    headers: jwtHeaders(jwt),
  });
  return r.data as {
    id: string;
    owner_id: string;
    name: string;
    budget: string;
  };
}

async function listTeamPlayers(teamId: string, jwt?: string) {
  const r = await axios.get(`${env.TEAM_SERVICE_URL}/teams/${teamId}/players`, {
    headers: jwtHeaders(jwt),
  });
  return (r.data?.items ?? []) as Array<{
    id: string;
    name: string;
    position: string;
  }>;
}

// ✅ Seller-side (internal secret)
async function removePlayerInternal(teamId: string, playerId: string) {
  await axios.delete(
    `${env.TEAM_SERVICE_URL}/internal/teams/${teamId}/players/${playerId}`,
    {
      headers: internalHeaders(),
    }
  );
}
async function patchSellerBudgetInternal(teamId: string, newBudget: number) {
  await axios.patch(
    `${env.TEAM_SERVICE_URL}/internal/teams/${teamId}/budget`,
    { budget: newBudget },
    { headers: internalHeaders() }
  );
}

// ✅ Buyer-side (JWT)
async function addPlayerBuyer(teamId: string, playerId: string, jwt: string) {
  await axios.post(
    `${env.TEAM_SERVICE_URL}/teams/${teamId}/players`,
    { playerId },
    { headers: jwtHeaders(jwt) }
  );
}
async function patchBuyerBudget(
  teamId: string,
  jwt: string,
  newBudget: number
) {
  await axios.patch(
    `${env.TEAM_SERVICE_URL}/teams/${teamId}`,
    { budget: newBudget },
    { headers: jwtHeaders(jwt) }
  );
}

// --------------------------------------------------------
// ✅ Market functionality
// --------------------------------------------------------

export async function createListing(input: {
  sellerTeamId: string;
  playerId: string;
  price: number;
  requesterSub: string;
  jwt: string;
}): Promise<Listing> {
  const seller = await getTeam(input.sellerTeamId, input.jwt);
  if (seller.owner_id !== input.requesterSub)
    throw new UnauthorizedError("not_seller_owner");

  const players = await listTeamPlayers(seller.id, input.jwt);
  const player = players.find((p) => p.id === input.playerId);
  if (!player) throw new BadRequestError("player_not_in_seller_team");

  const dup = await pool.query(
    `SELECT 1 FROM listings WHERE player_id=$1 AND status='active'`,
    [input.playerId]
  );
  if (dup.rowCount) throw new ConflictError("player_already_listed");

  const { rows } = await pool.query<Listing>(
    `INSERT INTO listings (seller_team_id, player_id, price, seller_team_name, player_name)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [seller.id, input.playerId, input.price, seller.name, player.name]
  );
  return rows[0];
}

export async function listActive(q: {
  teamName?: string;
  playerName?: string;
  minPrice?: number;
  maxPrice?: number;
  limit: number;
  offset: number;
}) {
  const where: string[] = [`status='active'`];
  const params: any[] = [];
  const push = (frag: string, val: any) => {
    params.push(val);
    where.push(frag.replace("?", `$${params.length}`));
  };

  if (q.teamName)
    push(`lower(seller_team_name) LIKE lower(?)`, `%${q.teamName}%`);
  if (q.playerName)
    push(`lower(player_name) LIKE lower(?)`, `%${q.playerName}%`);
  if (q.minPrice != null) push(`price >= ?`, q.minPrice);
  if (q.maxPrice != null) push(`price <= ?`, q.maxPrice);

  params.push(q.limit);
  const lim = `$${params.length}`;
  params.push(q.offset);
  const off = `$${params.length}`;

  const sql = `SELECT * FROM listings WHERE ${where.join(" AND ")}
               ORDER BY created_at DESC LIMIT ${lim} OFFSET ${off}`;
  const { rows } = await pool.query<Listing>(sql, params);
  return rows;
}

async function getListing(id: string) {
  const { rows } = await pool.query<Listing>(
    `SELECT * FROM listings WHERE id=$1`,
    [id]
  );
  if (!rows[0]) throw new NotFoundError("listing_not_found");
  return rows[0];
}

export async function cancelListing(
  id: string,
  requesterSub: string,
  jwt: string
) {
  const l = await getListing(id);
  const seller = await getTeam(l.seller_team_id, jwt);

  if (seller.owner_id !== requesterSub)
    throw new UnauthorizedError("not_seller_owner");
  if (l.status !== "active") throw new ConflictError("not_active");

  const { rows } = await pool.query<Listing>(
    `UPDATE listings SET status='cancelled', updated_at=now() WHERE id=$1 RETURNING *`,
    [id]
  );
  return rows[0];
}
async function recordTransfer(
  seller_team_id: string,
  buyer_team_id: string,
  player_id: string,
  price: number,
  listing_id: string
) {
  await axios.post(`${env.TRANSFER_SERVICE_URL}/internal/transfers`, {
    seller_team_id,
    buyer_team_id,
    player_id,
    price,
    listing_id,
  });
}

export async function buyListing(
  id: string,
  buyerTeamId: string,
  jwt: string,
  requesterSub: string
) {
  const l = await getListing(id);
  if (l.status !== "active") throw new ConflictError("not_active");

  const seller = await getTeam(l.seller_team_id, jwt);
  const buyer = await getTeam(buyerTeamId, jwt);

  if (buyer.owner_id !== requesterSub)
    throw new UnauthorizedError("not_buyer_owner");
  if (seller.id === buyer.id) throw new ConflictError("same_team");

  const sellerPlayers = await listTeamPlayers(seller.id, jwt);
  const buyerPlayers = await listTeamPlayers(buyer.id, jwt);
  const sellerHasPlayer = !!sellerPlayers.find((p) => p.id === l.player_id);
  if (!sellerHasPlayer) throw new ConflictError("seller_no_longer_has_player");

  const sellerAfter = sellerPlayers.length - 1;
  const buyerAfter = buyerPlayers.length + 1;
  if (sellerAfter < 15) throw new ConflictError("seller_min_size_violated");
  if (buyerAfter > 25) throw new ConflictError("buyer_max_size_violated");

  const ask = Number(l.price);
  const finalPrice = Math.round(ask * 0.95 * 100) / 100;
  const buyerBudget = Number(buyer.budget);
  const sellerBudget = Number(seller.budget);
  if (buyerBudget < finalPrice) throw new ConflictError("insufficient_budget");

  // ✅ Internal calls for seller, JWT for buyer
  await removePlayerInternal(seller.id, l.player_id);
  await addPlayerBuyer(buyer.id, l.player_id, jwt);
  await patchBuyerBudget(buyer.id, jwt, buyerBudget - finalPrice);
  await patchSellerBudgetInternal(seller.id, sellerBudget + finalPrice);
  const { rows } = await pool.query<Listing>(
    `UPDATE listings
     SET status='sold', buyer_team_id=$2, price=$3, updated_at=now()
   WHERE id=$1
   RETURNING *`,
    [id, buyer.id, finalPrice]
  );
  const sold = rows[0];

  // create a transfer audit row
  await recordTransfer(seller.id, buyer.id, l.player_id, finalPrice, l.id);

  return sold;
}
