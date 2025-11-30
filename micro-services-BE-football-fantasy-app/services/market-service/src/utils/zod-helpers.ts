import { z } from 'zod';

export const createListingSchema = z.object({
  sellerTeamId: z.string().uuid(),
  playerId: z.string().min(1),
  price: z.number().nonnegative()
});

export const buySchema = z.object({
  buyerTeamId: z.string().uuid()
});
