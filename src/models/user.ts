import mongoose from "mongoose";

export interface User {
  _id: mongoose.Types.ObjectId
  fullName: string
  password: string
  profilePicture: string
  createdAt: Date
  updatedAt: Date
  email: string
}

const userSchema = new mongoose.Schema<User>({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  profilePicture: {
    type: String,
    required: true,
    default: "https://unsplash.com/photos/grayscale-photo-of-man-XHVpWcr5grQ",
  },
  createdAt: Date,
  updatedAt: Date
});


export const UserModel = mongoose.model("users", userSchema)
