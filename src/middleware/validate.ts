import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validation = (schema: z.AnyZodObject) => {
  const validationMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const validationResult = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!validationResult.success) {
      const result: Record<string, string> = {};
      for (const entry of validationResult.error.errors) {
        result[entry.path[entry.path.length - 1]] = entry.message;
      }

      next({
        status: 400,
        message: "this error happened while validating the request",
        payload: result,
      });
    } else next();
  };

  return validationMiddleware;
};
