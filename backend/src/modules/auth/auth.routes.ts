import { Router } from "express";
import { registerUser } from "./auth.controller";

export const authRouter = Router();

authRouter.post("/register", registerUser);
