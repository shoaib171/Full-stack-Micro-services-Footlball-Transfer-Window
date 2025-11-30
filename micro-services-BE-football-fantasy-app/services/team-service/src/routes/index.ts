import { Router } from "express";
import { health } from "../controllers/health.controller.js";
import * as team from "../controllers/team.controller.js";
import { authGuard } from "../middlewares/auth.middleware.js";
import { internalGuard } from "../middlewares/internal.middleware.js";
const r = Router();
// health
r.get("/healthz", health);
// teams
r.post("/teams", authGuard, team.create);
r.get("/teams", authGuard, team.list); // use ?owner=me to list my teams
r.get("/teams/:id", authGuard, team.getById);
r.patch("/teams/:id", authGuard, team.update);
r.delete("/teams/:id", authGuard, team.destroy);

// team players
r.get("/teams/:id/players", authGuard, team.listPlayers);
r.post("/teams/:id/players", authGuard, team.addPlayer);
r.delete("/teams/:id/players/:playerId", authGuard, team.removePlayer);

r.post("/internal/teams/:id/players", internalGuard, team.internalAddPlayer);
r.delete("/internal/teams/:id/players/:playerId", internalGuard, team.internalRemovePlayer);
r.patch("/internal/teams/:id/budget", internalGuard, team.internalPatchBudget);

export default r;
