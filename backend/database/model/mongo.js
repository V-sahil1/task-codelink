import mongoose from "mongoose";
const userModel= new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"name is Required"],

        },
         email:{
            type:String,
            required:[true,"email is Required"],

        },
         password:{
            type:String,
            required:[true,"password is Required"],
        },
        age:{
            type:Number,
            required:true

        }
    }
)

const User = mongoose.model("User",userModel);
export default User;