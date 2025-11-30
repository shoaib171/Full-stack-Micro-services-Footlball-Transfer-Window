import { Router } from "express";
import { authenticate, me, logout } from "../controllers/auth.controller.js";
import { authGuard } from "../middlewares/auth.middleware.js";

const r = Router();

r.post("/authenticate", authenticate);
r.get("/me", authGuard, me);
r.post("/logout", authGuard, logout);

export default r;
