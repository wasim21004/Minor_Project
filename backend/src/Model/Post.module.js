import mongoose from "mongoose";
const postSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    users:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
]
})
const project= mongoose.model("post",postSchema)
export default project