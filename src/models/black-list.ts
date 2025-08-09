import mongoose from "mongoose";
import { User } from "./user";

export interface BlackList {
  _id: mongoose.Types.ObjectId
  ownedBy:User | string
  token: string
}

const blackListSchema = new mongoose.Schema<BlackList>({
  ownedBy: { type: mongoose.Types.ObjectId, ref: "users", required: true },
  token: { type: String, required: true },
});

export const BlackListModel = mongoose.model("blackList", blackListSchema)
