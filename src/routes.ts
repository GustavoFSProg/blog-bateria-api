import { Request, Response, Router } from "express";
import AdminController from "./Controllers/AdminController";
import { multerConfig } from "./config/uploader";
import PostController from "./Controllers/PostController";
import { multerConfigAdmin } from "./config/uploader-admin";
// import { isAuthorized } from "./authorize";

const routes = Router();

routes.get("/", (req: Request, res: Response) => {
  return res.json("Api Rodando!");
});

// Admin Routes
routes.post("/create-admin", multerConfigAdmin, AdminController.CreateAdmin);
routes.get("/get-admins", AdminController.GetAdmin);
routes.post("/login", AdminController.Login);
routes.post("/validacao", AdminController.Validacao);

// posts
routes.post("/create-post", multerConfig, PostController.CreatePost);
routes.get("/get-posts", PostController.GetPosts);
routes.post("/auth", PostController.isAuthorized);
routes.get("/get-one-post/:id", PostController.GetOnePost);
routes.put("/likes/:id", PostController.Likes);
routes.put("/views/:id", PostController.Views);

export default routes;
