import express from "express";
import helmet from "helmet";
import cors from "cors";
import pinoHttp from "pino-http";
import routes from "./routes/index.js";
import { requestId } from "./middlewares/request-id.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { logger } from "./config/logger.js";

const app = express();
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(requestId);
app.use(pinoHttp({ logger, customProps: (req) => ({ requestId: (req as any).requestId }) }));
app.use("/", routes);
app.use(errorHandler);
export default app;
