export const env = {
  PORT: parseInt(process.env.PORT || "3003", 10),
  DATABASE_URL: process.env.DATABASE_URL || "",
  TEAM_SERVICE_URL: process.env.TEAM_SERVICE_URL,
  TRANSFER_SERVICE_URL: process.env.TRANSFER_SERVICE_URL,
  KAFKA_BROKER: process.env.KAFKA_BROKER || "broker:29092",
  KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID || "market-service",
  JWT_SECRET: process.env.JWT_SECRET ?? "super-secret-change-me",
  NODE_ENV: process.env.NODE_ENV || "development",
};
