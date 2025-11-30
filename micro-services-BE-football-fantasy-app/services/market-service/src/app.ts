import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import routes from './routes/index.js';
import { logger } from './config/logger.js';
import { isHttpError } from './utils/http-errors.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(pinoHttp({ logger }));

app.use('/', routes);

// error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (isHttpError(err)) return res.status(err.status).json({ error: err.code ?? 'error', message: err.message });
  return res.status(500).json({ error: 'internal_error' });
});

export default app;
