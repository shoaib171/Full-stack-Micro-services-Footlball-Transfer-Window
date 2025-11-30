import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { runMigrations } from "./db/migrate.js";

async function main() {
  await runMigrations();
  app.listen(env.PORT, () => logger.info({ port: env.PORT }, "transfer-service listening"));
}
main().catch((err) => {
  logger.error({ err }, "transfer-service fatal");
  process.exit(1);
});
