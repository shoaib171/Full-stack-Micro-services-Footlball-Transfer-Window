import { Router } from 'express';
import { authGuard } from '../middlewares/auth.middleware.js';
import * as c from '../controllers/market.controller.js';

const r = Router();
r.get('/healthz', (_req, res) => res.json({ status: 'ok' }));
r.get('/listings', c.list);              
r.post('/listings', authGuard, c.create);  
r.post('/listings/:id/buy', authGuard, c.buy);
r.post('/listings/:id/cancel', authGuard, c.cancel);

export default r;
