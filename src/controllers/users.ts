import { Request, Response } from "express";
import { createUserService, listUsersService } from "../services/users";

export const createUserController = async (req: Request, res: Response) => {
  const createdUser = await createUserService(req.body);

  res.status(createdUser.status).json({
    success: createdUser.success,
    message: createdUser.message,
    payload: createdUser.payload,
  });
};

export const listUsersController = async (req: Request, res: Response) => {
  const users = await listUsersService();
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    payload: { users },
  });
};
