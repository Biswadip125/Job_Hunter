import { z } from "zod";
import { NAME_LENGTH, PASSWORD_LENGTH } from "../../constants/auth.constant";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(NAME_LENGTH, `Name must be ${NAME_LENGTH} characters long`),

  email: z.string().trim().pipe(z.email("Please provide a valid email")),
  password: z
    .string()
    .trim()
    .min(
      PASSWORD_LENGTH,
      `Password must be atleast ${PASSWORD_LENGTH} characters long`,
    ),
});

export type RegisterInput = z.infer<typeof registerSchema>;
