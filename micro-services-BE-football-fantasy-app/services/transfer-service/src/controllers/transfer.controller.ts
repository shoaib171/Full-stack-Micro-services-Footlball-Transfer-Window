import type { Request, Response, NextFunction } from 'express';
import * as svc from '../services/transfer.service.js';
import { createTransferSchema, listTransfersQuerySchema } from '../utils/zod-helpers.js';
import { BadRequestError } from '../utils/http-errors.js';

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    if (!user) throw new BadRequestError('no_user_in_request');
    const body = createTransferSchema.parse(req.body);
    const jwt = (req.header('authorization') ?? '').replace(/^Bearer\s+/, '');
    const out = await svc.createTransfer({
      sellerTeamId: body.sellerTeamId,
      buyerTeamId: body.buyerTeamId,
      playerId: body.playerId,
      price: body.price,
      listingId: body.listingId ?? null,
      requesterSub: user.sub,
      jwt,
    });
    res.status(201).json(out);
  } catch (e) { next(e); }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const row = await svc.getTransfer(req.params.id);
    res.json(row);
  } catch (e) { next(e); }
}

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const q = listTransfersQuerySchema.parse(req.query);
    const rows = await svc.listTransfers(q.teamId, q.limit, q.offset);
    res.json({ items: rows, limit: q.limit, offset: q.offset });
  } catch (e) { next(e); }
}

export async function internalCreate(req: Request, res: Response, next: NextFunction) {
  try {
    const { seller_team_id, buyer_team_id, player_id, price, listing_id } = req.body;
    const row = await svc.create({ seller_team_id, buyer_team_id, player_id, price, listing_id });
    res.status(201).json(row);
  } catch (e) { next(e); }
}