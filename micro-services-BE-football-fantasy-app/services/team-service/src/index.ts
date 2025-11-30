import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { runMigrations } from "./db/migrate.js";
import { connectConsumer } from "./config/kafka.js";
import { startUserRegisteredWorker } from "./workers/user-registered.worker.js";

async function main() {
  await runMigrations();

  app.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, "team-service listening");
  });

  await connectConsumer();
  await startUserRegisteredWorker();
  logger.info("team-service consumer ready");
}

main().catch((err) => {
  logger.error({ err }, "Fatal boot error");
  process.exit(1);
});
