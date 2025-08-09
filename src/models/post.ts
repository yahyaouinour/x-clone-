import mongoose from "mongoose";
import { User } from "./user";

export interface Post {
  _id: mongoose.Types.ObjectId
  postedBy:User | string
  images: string[]
  description?: string
  likesCount: number
  retweetsCount: number
  commentsCount: number
  createdAt: Date
  updatedAt: Date
}

const postSchema = new mongoose.Schema<Post>({
  postedBy: { type: mongoose.Types.ObjectId, ref: "users", required: true },
  images: [{ type: String }],
  description: { type: String, required: false },
  likesCount: { type: Number, default: 0 },
  retweetsCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  createdAt: Date,
  updatedAt: Date,
});

export const PostModel = mongoose.model("posts", postSchema)
