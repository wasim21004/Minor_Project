import project from "../Model/Post.module.js";
import mongoose from "mongoose";
export const createPost=async ({name,userId})=>{
    if(!name ){
        throw new Error("Name is required");
    }
    if(!userId){
        throw new Error("UserId is required")
    }
    let post;
   try {
     post=await project.create({
        name,
        users:[userId]
    })
   } catch (error) {
    if(error.code===11000){
        throw new Error("already file name exist ");
    }
    throw error
   }
    return post;
}


export const getProjectById = async ({ projectId }) => {
    if (!projectId) {
        throw new Error("projectId is required")
    }

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
        throw new Error("Invalid projectId")
    }

    const projects = await project.findOne({
        _id: projectId
    }).populate('users')

    return projects;
}
