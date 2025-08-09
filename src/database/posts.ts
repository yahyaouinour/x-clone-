import { Post, PostModel } from "../models/post";

type CreatePostArgs = {
  description?: string;
  postedBy: string;
  images: string[];
};

export async function createPost(args: CreatePostArgs) {
  return await PostModel.create({
    description: args.description,
    postedBy: args.postedBy,
    images: args.images,
  });
}

export async function listPosts(userId?: string): Promise<Post[]> {
  if (userId !== undefined) return await PostModel.find({ postedBy: userId });

  return await PostModel.find();
}
