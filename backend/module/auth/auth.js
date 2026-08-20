import User from "../../database/model/mongo";



export const Register = async(req,res)=>{
    try {
        const{name,email,password,confirmpassword} = req.body;

        if(!name || !email || !password || !confirmpassword)
        {
            res.status(400).json({
                message:"All fields are required",

            })
        }
        if(confirmpassword != password){
            res.status(400).json({
                message:"confirmpassword is not match with password"
            })
        }

        const existingUser = await User.findOne(email);
        if(existingUser){
            res.status(409).json({
                message:"Email is already Exist"
            })
        }


        const user = await User.create({
            name,
            email,
            password
        })

        res.status(201).json({
            message:"Register Successfully",
            user
        })
        
    } catch (error) {
        res.status(500).json({
            message:"Something Gones Wrong",
            errro: error.message
        })
        
    }
}