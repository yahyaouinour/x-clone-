import { Application } from "express";
import { validation } from "../middleware/validate";
import { loginController, logoutController } from "../controllers/auth";
import { z } from "zod";
import { auth } from "../middleware/auth";

export function configureAuth(app: Application) {
  app.post("/login", [
    validation(
      z.object({
        body: z.object({
          email: z.string().email(),
          password: z.string(),
        }),
      })
    ),
    loginController,
  ]);

  app.post("/logout", [auth, logoutController])
}
