import { addToUser, getAllProject, getprojectById, projectCreate } from "../Controllers/project.controller.js";
import {body} from "express-validator"
import express from "express"
import middleware from "../Middleware/middleware.js";
const route=express.Router();

route.post("/create",[
body("name").isString().withMessage("Name is required ")
],middleware.verifyToken,projectCreate)

route.get("/all",middleware.verifyToken,getAllProject)
route.post("/addUser",middleware.verifyToken,addToUser)

route.get('/get-project/:projectId',
    middleware.verifyToken,
    getprojectById
)



export default route