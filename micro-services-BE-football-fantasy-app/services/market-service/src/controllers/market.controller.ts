import type { Request, Response, NextFunction } from 'express';
import * as svc from '../services/market.service.js';
import { createListingSchema, buySchema } from '../utils/zod-helpers.js';

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    const jwt = (req.header('authorization') ?? '').replace(/^Bearer\s+/, '');
    const body = createListingSchema.parse(req.body);
    const out = await svc.createListing({
      sellerTeamId: body.sellerTeamId,
      playerId: body.playerId,
      price: body.price,
      requesterSub: user?.sub!,
      jwt,
    });
    res.status(201).json(out);
  } catch (e) {
    next(e);
  }
}

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const q = {
      teamName: (req.query.teamName as string) || undefined,
      playerName: (req.query.playerName as string) || undefined,
      minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
      limit: Number(req.query.limit ?? 50),
      offset: Number(req.query.offset ?? 0),
    };
    const items = await svc.listActive(q);
    res.json({ items, limit: q.limit, offset: q.offset });
  } catch (e) {
    next(e);
  }
}

export async function buy(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    const jwt = (req.header('authorization') ?? '').replace(/^Bearer\s+/, '');
    const { buyerTeamId } = buySchema.parse(req.body);
    const out = await svc.buyListing(req.params.id, buyerTeamId, jwt, user?.sub!);
    res.json(out);
  } catch (e) {
    next(e);
  }
}

export async function cancel(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    const jwt = (req.header('authorization') ?? '').replace(/^Bearer\s+/, '');
    const out = await svc.cancelListing(req.params.id, user?.sub!, jwt);
    res.json(out);
  } catch (e) {
    next(e);
  }
}
