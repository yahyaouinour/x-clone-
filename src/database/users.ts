import { User, UserModel } from "../models/user";

type CreateUserArgs = {
  fullName: string;
  password: string;
  profilePicture: string;
  email: string;
};

export async function createUser(args: CreateUserArgs) {
  return await UserModel.create({
    fullName: args.fullName,
    password: args.password,
    email: args.email,
    profilePicture: args.profilePicture,
  });
}

export async function listUsers(): Promise<User[]> {
  return await UserModel.find();
}

export async function getUserByEmail(email: string): Promise<User | null> {
  return await UserModel.findOne({ email });
}

export async function getUserById(userId: string): Promise<User | null> {
  return await UserModel.findById(userId);
}
