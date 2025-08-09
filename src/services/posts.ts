import { createPost, listPosts } from "../database/posts";
import { Post } from "../models/post";

type CreatePostArgs = {
  postedBy: string;
  images: string[];
  description: string;
};

export async function createPostService(args: CreatePostArgs) {
  return await createPost({
    description: args.description,
    images: args.images,
    postedBy: args.postedBy,
  });
}

export async function listPostsService() {
  return await listPosts();
}
