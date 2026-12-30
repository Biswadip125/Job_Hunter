import { prisma } from "../../config/database";

export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: {
      email,
    },
  });
}

export async function createNewUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash: data.password,
    },
    omit: {
      passwordHash: true,
    },
  });

  return user;
}
