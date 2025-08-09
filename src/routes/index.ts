import { Application } from "express";
import { configurePosts } from "./posts";
import { configureUsers } from "./users";
import { configureAuth } from "./auth";

export function configureRoutes(app: Application) {
  configurePosts(app)
  configureUsers(app)
  configureAuth(app)
}