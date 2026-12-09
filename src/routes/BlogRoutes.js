import express from "express";
import { DeleteBlog, GetAllBlog, GetSingleBlog, PostBlog, UpdateBlog } from "../controllers/BlogControllers.js";


const Router = express.Router();

// get user data
Router.get("/", GetAllBlog);

// post users data
Router.post("/add-blog",PostBlog );


//  get a single blog id
Router.get("/:id", GetSingleBlog);

// delete a blog
Router.delete("/:id", DeleteBlog);

// update a blog
Router.put("/:id", UpdateBlog);

export default Router;
