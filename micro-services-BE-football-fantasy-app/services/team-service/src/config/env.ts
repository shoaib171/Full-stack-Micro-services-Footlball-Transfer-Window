type EnvShape = {
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  KAFKA_BROKER?: string;
  KAFKA_CLIENT_ID?: string;
  NODE_ENV: string;
};
export const env:EnvShape = {
  PORT: parseInt(process.env.PORT || "3002", 10),
  DATABASE_URL: process.env.DATABASE_URL || "",
  JWT_SECRET: process.env.JWT_SECRET ?? "super-secret-change-me",
  KAFKA_BROKER: process.env.KAFKA_BROKER || "broker:29092",
  KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID || "team-service",
  NODE_ENV: process.env.NODE_ENV || "development",
  
};
