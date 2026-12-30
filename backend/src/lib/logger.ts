// logger.js
import pino from "pino";
import { env } from "../config/env";

const isDevelopment = process.env.isProducion !== "production";

export const logger = pino({
  // Control minimum log level via environment variable (defaults to 'info')
  level: env.logLevel || "info",

  // Output level names (e.g., "info") instead of numbers (e.g., 30)
  formatters: {
    level: (label) => {
      return { level: label };
    },
  },

  // Pretty-print logs only during local development
  transport: isDevelopment
    ? {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
        },
      }
    : undefined,
});
