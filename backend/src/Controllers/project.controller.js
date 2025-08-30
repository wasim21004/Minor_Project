import { validationResult } from "express-validator";
import { createPost,getProjectById } from "../Service/Post.Service.js";

import userModel from "../Model/user.model.js"
import project from "../Model/Post.module.js";
import mongoose from "mongoose";
export const projectCreate = async (req, res) => {
    const err = validationResult(req)
    if (!err.isEmpty()) {
        res.status(401).json({
            success: false,
            Error: err.array(),
        })
    }
    try {
        let { name } = req.body;
        let userId = req.user._id;
        const project = await createPost({ name, userId });
        res.status(201).json({
            success: true,
            message:"Project Create Sucessfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            Error: error.message,
            message: "Internal server error"
        })
    }
}
export const getAllProject = async (req, res) => {
    const localUser = await userModel.findOne({ email: req.user.email })
    if (!localUser) {
        res.status(401).json({
            success: false,
            message: "local user not exits",
        })

    }
    try {
        const allUser = await project.find({ users: localUser._id }).sort({ name: 1 })
        res.status(200).json({
            success: true,
            project: allUser
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            Error: error.message,
            message: "Internal server error"
        })
    }
}

export const addToUser = async (req, res) => {
    try {
        const localUser = await userModel.findOne({ email: req.user.email });
        if (!localUser) {
            return res.status(401).json({
                success: false,
                message: "local user not exists",
            });
        }

        let { projectId, User } = req.body;
        
        // Convert User to array if it's not already
        const userArray = Array.isArray(User) ? User : [User];

        if (!projectId) {
            return res.status(401).json({
                success: false,
                message: "ProjectId not exists",
            });
        }

        if (!userArray.length) {
            return res.status(401).json({
                success: false,
                message: "Users are required to be added",
            });
        }

        const projectId_Valid = await project.findOne({
            _id: projectId,
            users: localUser._id
        });

        if (!projectId_Valid) {
            return res.status(401).json({
                success: false,
                message: "Project Id invalid",
            });
        }

        // Validate all users exist
        const user_Valid = await userModel.find({ _id: { $in: userArray } });
        if (user_Valid.length !== userArray.length) {
            return res.status(401).json({
                success: false,
                message: "One or more users are invalid",
            });
        }

        const AddtoUser = await project.findOneAndUpdate(
            { _id: projectId },
            {
                $addToSet: {
                    users: { $each: userArray }
                }
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            data: AddtoUser,
            message:"Added User Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            Error: error.message,
            message: "Internal server error"
        });
    }
};
export const getprojectById = async (req, res) => {

    const { projectId } = req.params;

    try {

        const project = await getProjectById({ projectId });

        return res.status(200).json({
            project
        })

    } catch (err) {
        console.log(err)
        res.status(400).json({ error: err.message })
    }

}
