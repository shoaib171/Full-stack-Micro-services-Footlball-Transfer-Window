import "dotenv/config";
function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}
export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.AUTH_PORT ?? process.env.PORT ?? 3001),
  DATABASE_URL: required("AUTH_DB_URL", process.env.AUTH_DB_URL),
  JWT_SECRET: required("JWT_SECRET", process.env.JWT_SECRET ?? "dev-secret-change"),
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? "1d",
  KAFKA_CLIENT_ID:process.env.KAFKA_CLIENT_ID,
  KAFKA_BROKER:process.env.KAFKA_BROKER

};
