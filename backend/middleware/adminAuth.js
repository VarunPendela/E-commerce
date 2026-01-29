import express from 'express';
import jwt from 'jsonwebtoken';

const adminAuth=async(req,res,next)=>{
    try{
        const {token}=req.headers;
        if(!token){
            return res.json({message:"No token provided",success:false});
        }
        const token_decode=jwt.verify(token,process.env.JWT_SECRET);
        if(token_decode===process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD){
            next();
        }
        else{
            return res.json({message:"Invalid token",success:false});
        }
    }catch(error){
        console.log(error);
        res.json({message:"Error in admin authentication",success:false});
    }
}

export default adminAuth;