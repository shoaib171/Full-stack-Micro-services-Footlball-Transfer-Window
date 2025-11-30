import { Router } from 'express';
import { authGuard } from '../middlewares/auth.middleware.js';
import * as c from '../controllers/transfer.controller.js';

const r = Router();

r.get('/healthz', (_req, res) => res.json({ status: 'ok' }));
r.get('/transfers', authGuard, c.list);         // ?teamId=&limit=&offset=
r.post('/internal/transfers', c.internalCreate); // internal, no auth

export default r;
