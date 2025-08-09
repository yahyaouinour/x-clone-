import { Request, Response } from "express";
import { createPostService, listPostsService } from "../services/posts";

export const createPostController = async (req: Request, res: Response) => {
  const userId = req.body.loggedUser.userId
  const createdPost = await createPostService({
    postedBy: userId,
    images: req.body.images,
    description: req.body.description
  });

  res.status(201).json({
    success: true,
    message: "post created successfully",
    payload: { post: createdPost },
  });
};

export const listPostsController = async (req: Request, res: Response) => {
  console.log("controller")
  const posts = await listPostsService();
  res.status(200).json({
    success: true,
    message: "Posts fetched successfully",
    payload: { posts },
  });
};
