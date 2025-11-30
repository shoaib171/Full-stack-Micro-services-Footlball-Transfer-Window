import type { Request, Response, NextFunction } from "express";
import * as svc from "../services/team.service.js";
import { createTeamSchema, updateTeamSchema, addPlayerSchema } from "../utils/zod-helpers.js";
import { BadRequestError, NotFoundError } from "../utils/http-errors.js";

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string; email: string } | undefined;
    if (!user) throw new BadRequestError("No user in request");
    const input = createTeamSchema.parse(req.body);
    const team = await svc.createTeam(user.sub, input.name, input.budget);
    return res.status(201).json(team);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const team = await svc.getTeam(req.params.id);
    if (!team) throw new NotFoundError("team_not_found");
    return res.json(team);
  } catch (err) {
    next(err);
  }
}

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const owner = (req.query.owner as string) ?? undefined; // pass ?owner=me in gateway later if needed
    const limit = Number(req.query.limit ?? 20);
    const offset = Number(req.query.offset ?? 0);
    const ownerId = owner === "me" ? (req as any).user?.sub : undefined;
    const teams = await svc.listTeams(ownerId, limit, offset);
    return res.json({ items: teams, limit, offset });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    if (!user) throw new BadRequestError("No user in request");
    const patch = updateTeamSchema.parse(req.body);
    const team = await svc.updateTeam(req.params.id, user.sub, patch);
    return res.json(team);
  } catch (err) {
    next(err);
  }
}

export async function destroy(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    if (!user) throw new BadRequestError("No user in request");
    await svc.deleteTeam(req.params.id, user.sub);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function addPlayer(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    if (!user) throw new BadRequestError("No user in request");
    const { playerId } = addPlayerSchema.parse(req.body);
    const payload = await svc.addPlayer(req.params.id, user.sub, playerId);
    return res.status(201).json(payload);
  } catch (err) {
    next(err);
  }
}

export async function removePlayer(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as any).user as { sub: string } | undefined;
    if (!user) throw new BadRequestError("No user in request");
    const payload = await svc.removePlayer(req.params.id, user.sub, req.params.playerId);
    return res.status(204).json(payload);
  } catch (err) {
    next(err);
  }
}

export async function listPlayers(req: Request, res: Response, next: NextFunction) {
  try {
    const players = await svc.listPlayers(req.params.id);
    res.json({ items: players });
  } catch (err) {
    next(err);
  }
}


export async function internalAddPlayer(req: Request, res: Response, next: NextFunction) {
  try {
    const { playerId } = req.body as { playerId: string };
    // owner check bypassed (internal op)
    const payload = await svc.addPlayerInternal(req.params.id, playerId);
    res.status(201).json(payload);
  } catch (err) { next(err); }
}

export async function internalRemovePlayer(req: Request, res: Response, next: NextFunction) {
  try {
    const payload = await svc.removePlayerInternal(req.params.id, req.params.playerId);
    res.status(200).json(payload);
  } catch (err) { next(err); }
}

export async function internalPatchBudget(req: Request, res: Response, next: NextFunction) {
  try {
    const { budget } = req.body as { budget: number };
    const team = await svc.patchBudgetInternal(req.params.id, budget);
    res.json(team);
  } catch (err) { next(err); }
}
