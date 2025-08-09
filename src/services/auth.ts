import { getUserByEmail, getUserById } from "../database/users";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { addToken } from "../database/black-list";

type LoginArgs = {
  email: string;
  password: string;
};

export const loginService = async (args: LoginArgs) => {
  const existingUser = await getUserByEmail(args.email);
  if (!existingUser) {
    return {
      success: false,
      message: "invalid credentials",
      status: 400,
    };
  }

  const comparisonResult = await bcrypt.compare(
    args.password,
    existingUser.password
  );

  if (!comparisonResult) {
    return {
      success: false,
      message: "invalid credentials",
      status: 400,
    };
  }

  const token = await jwt.sign(
    { userId: existingUser._id, email: args.email },
    process.env.JWT_SECRET as string,
    { expiresIn: 24 * 60 * 60 * 1000 }
  );

  return {
    success: true,
    status: 200,
    message: "logged in successfully",
    payload: { token },
  };
};

type LogoutServiceArgs = {
  token: string;
  userId: string;
};

export const logoutService = async (args: LogoutServiceArgs) => {
  const existingUser = await getUserById(args.userId);
  if (!existingUser) {
    return {
      success: false,
      message: "invalid or not found user",
      status: 404,
    };
  }

  await addToken({
    token: args.token,
    ownedBy: args.userId,
  });

  return {
    success: true,
    message: "logged out successfully",
    status: 203,
    payload: { userId: args.userId },
  };
};
