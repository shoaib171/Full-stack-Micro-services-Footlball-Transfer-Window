import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { runMigrations } from "./db/migrate.js";
import { ensureProducer } from "./config/kafka.js";

const port = env.PORT;

async function main() {
  await runMigrations();
  await ensureProducer(); // <— connect Kafka producer once
  app.listen(port, () => {
    logger.info({ port }, "auth-service listening");
  });
}

main().catch((err) => {
  logger.error({ err }, "Fatal boot error");
  process.exit(1);
});
