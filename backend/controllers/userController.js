import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const createToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET);
}

//Route for user login
const loginUser=async(req,res)=>{
    try
    {
        const {email,password}=req.body;

        //checking user exists or not
        const user=await userModel.findOne({email});
        if(!user){
            return res.json({message:"User does not exist",success:false});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({message:"Invalid credentials",success:false});
        }
        const token=createToken(user._id);
        res.json({message:"Login successful",success:true,token});
    }
    catch(error){
        console.log(error);
        res.json({message:"Error in login",success:false});
    }
}

//Route for user registration
const registerUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body;

        //checking user already exixts or not
        const exists=await userModel.findOne({email});
        if(exists){
            return res.json({message:"User already exists",success:false});
        }

        //validating email format and strong password
        if(!validator.isEmail(email)){
            return res.json({message:"Invalid email format",success:false});
        }
        if(password.length<8){
            return res.json({message:"Password must be at least 8 characters long",success:false});
        }
        //hashing password
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const newUser=new userModel({
            name,
            email,
            password:hashedPassword,
        })

        const user=await newUser.save()

        const token=createToken(user._id);
        res.json({message:"User registered successfully",success:true,token});


    }catch(error){
        console.log(error);
        res.json({message:"Error in registering user",success:false});
    }
}


//Route for admin login

const adminLogin=async(req,res)=>{
    try{
        const{email,password}=req.body;
        if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
            const token=jwt.sign(email+password,process.env.JWT_SECRET);
            return res.json({message:"Admin login successful",success:true,token});
        }
        else{
            res.send({message:"Invalid admin credentials",success:false});
        }
    }catch(error){
        console.log(error);
        res.json({message:"Error in admin login",success:false});
    }
}
export {loginUser,registerUser,adminLogin};