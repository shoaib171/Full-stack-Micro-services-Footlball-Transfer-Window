import { Router } from "express";
import authRouter from "./auth.routes.js";
const router = Router();
// Health
router.get("/healthz", (_req, res) => res.json({ status: "ok" }));
// Mount /auth/*
router.use("/auth", authRouter);

export default router;
