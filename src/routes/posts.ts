import { Application } from "express";
import {
  createPostController,
  listPostsController,
} from "../controllers/posts";
import { validation } from "../middleware/validate";
import { z } from "zod";
import { auth } from "../middleware/auth";

export function configurePosts(app: Application) {
  app.post("/posts", [
    validation(
      z.object({
        body: z.object({
          images: z.array(z.string().url()),
          description: z.string(),
        }),
      })
    ),
    auth,
    createPostController,
  ]);
  app.get("/posts", listPostsController);
}
