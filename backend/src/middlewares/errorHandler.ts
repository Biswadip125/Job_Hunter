import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import { logger } from "../lib/logger";

export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  console.log("Error:", error);
  console.log("Name:", error.name);
  console.log("Instance of AppError:", error instanceof AppError);
  console.log("Constructor:", error.constructor.name);

  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      ...(error.errors && { errors: error.errors }),
    });
    return;
  }

  logger.error({ error }, "Unhandled Error");

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
}
