import { z } from 'zod';

export const createTransferSchema = z.object({
  sellerTeamId: z.string().uuid(),
  buyerTeamId: z.string().uuid(),
  playerId: z.string().uuid(),
  price: z.number().min(1),
  listingId: z.string().uuid().nullable().optional(),
});
export const listTransfersQuerySchema = z.object({
  teamId: z.string().uuid().optional(),
  limit: z.coerce.number().min(1).max(100).default(50),
  offset: z.coerce.number().min(0).default(0),
});
