import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'
import cookieParser from "cookie-parser"
import express from 'express'
import UserRouter from './src/Router/UserRouter.js'
import ProjectRoute from "./src/Router/Post.Router.js"
 
const app= express()

app.use(cors(
      {
        origin: 'http://localhost:5173', // Your frontend URL
        credentials: true
}
))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use("/api/user",UserRouter)
app.use("/projects",ProjectRoute)


export default app;
