import { Request, Response } from "express";
import { loginService, logoutService } from "../services/auth";
export const loginController = async (req: Request, res: Response) => {
  const loginToken = await loginService(req.body);

  res.status(loginToken.status).json({
    success: loginToken.success,
    message: loginToken.message,
    payload: loginToken.payload,
  });
};

export const logoutController = async (req: Request, res: Response) => {
  const logoutResult = await logoutService({
    userId: req.body.loggedUser.userId,
    token: req.body.loggedUser.token,
  });

  res.status(logoutResult.status).json({
    success: logoutResult.success,
    message: logoutResult.message,
    payload: logoutResult.payload,
  });
};
