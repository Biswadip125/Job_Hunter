import { Request, Response, NextFunction } from "express";
import { createUser } from "./auth.service";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, password } = req.body;

    const user = await createUser(name, email, password);

    return res.status(200).json({
      success: true,
      message: "User created successfully",
      data: {
        user,
      },
    });
  } catch (err) {
    next(err);
  }
};
