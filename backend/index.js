import express from "express";
import { connectDB } from "./database/config.js";
import dotenv from "dotenv";
import User from "./database/model/mongo.js";
import route from "./route.js";

// dotenv.config();
const app = express();
app.use(express.json());

connectDB()
route(app);

app.get("/hello",(req,res)=>{
   res.status(200).json({
    message:"hey Sahil"
   })
})
app.post("/create",async(req,res)=>{
    try {
          const{name,email,password,age}=req.body;
    const user =await User.create({
        name,
        email,
        password,
        age
    })
    res.status(200).json(
        {
            success:true,
            message:"User created Successfully",
            user
        }
    )
        
    } catch (error) {
        
        res.status(500).json({
            success:false,
            message:"Something went wrong"
        })
        
    }
  
})
app.patch("/:id",async(req,res)=>{
    try {
       const { id } = req.params;
       const { name, email, age } = req.body;
       const user = await User.findByIdAndUpdate(
        id,
        {name,email,age},

       );
       if(!user){
        return res.status(404).json({
            message:"User not found"
        })
       }
       res.status(200).json({
        message:"User updated sucessfully",
        user
       })
        
    } catch (error) {
        res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
})
app.get('/:id',async(req,res)=>{
    try {
        const { id } = req.params;
        const user =await User.findById(id);
        console.log("🚀 ~ user:", user)
        
        if(!user){
             res.status(400).json({
            message:"User not  Found",
            user
        })
            
        }

        res.status(201).json({
            message:"User get Successfully",
            user
        })
        
    } catch (error) {
         res.status(500).json({
            message:" Server Error",
            user
        })
        
    }
    
})
app.listen(3000, () => {
    console.log(process.env.MONGO_URI);
    
  console.log("Server running on port 3000");
});