const { findUserByEmail, createUser } = require("../models/user.model");
const generateToken = require("../utils/generateToken");
const { hashPassword, comparePassword } = require("../utils/hashpassword");


//signup
const Signup=async (req,res)=>{
    try {
        const {name,email,password}=req.body;
        const existingUser=await findUserByEmail(email);
        if(existingUser){
            return res.status(400).json(
                {
                    message:"User already existed with email",existingUser
                }
            )
        }
        const hashed=await hashPassword(password);
        const user=await createUser(
            {name,email,password:hashed}
        )
        res.json({message:"Signup successful",user})

    } catch (error) {
        res.status(500).json({error:error.message})
    }
}



//login
const Login =async(req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(401).send({
                status:false,
                message:"all fields are required"
            })
        }
        const user=await findUserByEmail(email)
        if(!user){
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch= await comparePassword(password,user.password)
        if(!isMatch){
            return res.status(400).json({
                message:"invalide credentials"
            })
        }
        const token =generateToken(user)
        res.json({message:"Login sucessfully",token})
        
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

module.exports={Signup,Login}