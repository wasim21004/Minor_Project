import mongoose from 'mongoose'
const userSchema=mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        unique:true,
        length:[6,"password should be at 6 charaters "]
    },
    profile:{
        type:String,
        default:null,
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date
})
const userModel=mongoose.model("user",userSchema)
export default userModel