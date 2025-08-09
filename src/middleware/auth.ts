import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { getToken } from "../database/black-list";

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (authHeader === undefined) {
    return next({
      success: false,
      message: "auth header is required",
      status: 400,
    });
  }

  const [_, token] = authHeader.split("Bearer ");
  if (token === undefined) {
    return next({
      success: false,
      message: "token not provided",
      status: 400,
    });
  }

  try {
    const payload = await jwt.verify(token, process.env.JWT_SECRET as string);
    const existingToken = await getToken(token)
    if (existingToken) {
      return next({
        success: false,
        status: 400,
        message: "invalid / expired token",
      });
    }
    
    Object.assign(req.body, { loggedUser: { ...(payload as any), token } });
  } catch (error) {
    return next({
      success: false,
      status: 400,
      message: "invalid / expired token",
    });
  }

  next();
};
