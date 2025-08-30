import dotenv from 'dotenv';
import express from 'express';
import connectDB from './src/Database/db.js';
import app from "./app.js"
import http from 'http'
import {Server} from "socket.io" 
import jwt from 'jsonwebtoken';
import project from './src/Model/Post.module.js'; 
import mongoose from 'mongoose';

// Load env vars
dotenv.config();

const PORT = process.env.PORT || 3030;

// Connect to database
connectDB();
const server= http.createServer(app)
const io=new Server(server,{
    cors:{
        origin:"*",
    }
});

io.use(async(socket,next)=>{

    try {

        const token=socket.handshake.auth?.token || socket.handshake.headers.authorization?.split(" ")[1];
        const projectId=socket.handshake.query.projectId ;
        if(!mongoose.Types.ObjectId.isValid(projectId)){
            return  next(new Error("projectId is invalid "))
        }
        socket.Project=await project.findById({_id:projectId})
    if(!token){
       return  next(new Error("no token is available "))
    }
    const decode=jwt.verify(token,process.env.JWT_SECRET)
    if(!decode){
       return next(new Error("toke is invalid "))
    }
    socket.user=decode;
    next()
        
    } catch (error) {
        console.log(error)
        next(error)
    }

})

io.on("connect", socket=>{
    socket.roomId=socket.Project._id.toString()
    
    console.log("a user is connected")
    
    socket.join(socket.roomId)

    socket.on("project-message",async data=>{
        const message = data.msg;
        socket.broadcast.to(socket.roomId).emit("project-message",data)
        console.log(message)
    })
    socket.on("disconnect",()=>{
        console.log("socket disconnected")
        socket.leave(socket.roomId)
    })
})


server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})