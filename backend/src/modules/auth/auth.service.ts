import { PASSWORD_LENGTH } from "../../constants/auth.constant";
import { AppError } from "../../errors/AppError";
import { User } from "../../types/auth.types";
import { createNewUser, findUserByEmail } from "./auth.repository";
import { registerSchema } from "./auth.validation";
import z from "zod";
export async function createUser(
  name: string,
  email: string,
  password: string,
): Promise<User | null> {
  if (!name || !email || !password) {
    throw new AppError(400, "All fields are required");
  }

  const result = registerSchema.safeParse({ name, email, password });

  if (!result.success) {
    const formattedErrors = z.flattenError(result.error);
    throw new AppError(400, "Validation failed", formattedErrors.fieldErrors);
  }

  const user = await findUserByEmail(email);

  if (user) {
    throw new AppError(
      400,
      "user already exists with this email, please login",
    );
  }

  const newUser = await createNewUser(result.data);

  if (!newUser) {
    throw new AppError(400, "Soory, User can not be created");
  }

  return newUser;
}
