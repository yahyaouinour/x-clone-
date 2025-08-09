import { Application } from "express";
import {
  createUserController,
  listUsersController,
} from "../controllers/users";
import { validation } from "../middleware/validate";
import { z } from "zod";

export function configureUsers(app: Application) {
  app.post("/users", [
    validation(
      z.object({
        body: z.object({
          fullName: z.string(),
          password: z.string(),
          email: z.string().email(),
          profilePicture: z.string().url().optional(),
        }),
      })
    ),
    createUserController,
  ]);
  app.get("/users", listUsersController);
}
