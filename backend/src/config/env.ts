import dotenv from "dotenv";

dotenv.config();

function checkRequiredEnvVariables(key: string) {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing env vraibles for ${key}`);
  }

  return value;
}

export const env = {
  port: process.env.PORT ?? 5000,
  isProduction: process.env.NODE_ENV ?? "develeopment",
  databaseUrl: checkRequiredEnvVariables("DATABASE_URL"),
  logLevel: process.env.LOG_LEVEl ?? "info",
};
