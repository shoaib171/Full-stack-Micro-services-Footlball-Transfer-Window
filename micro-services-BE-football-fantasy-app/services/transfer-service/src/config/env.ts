export const env = {
  PORT: Number(process.env.PORT ?? 3004),
  DATABASE_URL: String(process.env.DATABASE_URL),
  TEAM_SERVICE_URL: String(process.env.TEAM_SERVICE_URL ?? "http://team-service:3002"),
  JWT_SECRET: String(process.env.JWT_SECRET ?? "super-secret-change-me"),
  NODE_ENV: process.env.NODE_ENV ?? "development",
};
