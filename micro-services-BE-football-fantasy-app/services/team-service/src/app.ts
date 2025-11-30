import express from "express";
import helmet from "helmet";
import cors, { CorsOptions } from "cors";
import pinoHttp from "pino-http";
import routes from "./routes/index.js";
import { requestId } from "./middlewares/request-id.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { logger } from "./config/logger.js";

const app = express();

const corsOptions: CorsOptions = { origin: true, credentials: true };
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(requestId);
app.use(pinoHttp({
  customProps: (req) => ({ requestId: (req as any).requestId }),
  logger
}));

app.use("/", routes);
app.use(errorHandler);

export default app;
