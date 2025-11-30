export const env = {
  PORT: parseInt(process.env.PORT || "8080", 10),
  DATABASE_URL: process.env.DATABASE_URL || "",
  KAFKA_BROKER: process.env.KAFKA_BROKER || "broker:29092",
  KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID || "api-gateway",
  NODE_ENV: process.env.NODE_ENV || "development"
};
