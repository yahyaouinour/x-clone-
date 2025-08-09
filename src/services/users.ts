import { createUser, getUserByEmail, listUsers } from "../database/users";
import bcrypt from "bcrypt";

type CreateUserArgs = {
  fullName: string;
  password: string;
  profilePicture: string;
  email: string;
};

export async function createUserService(args: CreateUserArgs) {
  const existingUser = await getUserByEmail(args.email);
  if (existingUser) {
    return {
      success: false,
      status: 409,
      message: "email already taken",
    };
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(args.password, salt);
  const createdUser = await createUser({
    fullName: args.fullName,
    password: hashedPassword,
    profilePicture: args.profilePicture,
    email: args.email,
  });

  return {
    success: true,
    status: 201,
    message: "user created successfully",
    payload: { userId: createdUser._id },
  };
}

export async function listUsersService() {
  return await listUsers();
}
