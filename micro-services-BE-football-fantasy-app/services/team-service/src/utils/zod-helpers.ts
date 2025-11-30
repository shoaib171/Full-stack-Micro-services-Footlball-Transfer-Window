import { z } from "zod";

export const createTeamSchema = z.object({
  name: z.string().min(2).max(80),
  budget: z.number().optional() // default in DB
});

export const updateTeamSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  budget: z.number().optional()
});

export const addPlayerSchema = z.object({
  playerId: z.string().min(1)
});
