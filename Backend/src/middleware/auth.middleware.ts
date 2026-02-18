import { NextFunction, Request, Response } from "express";
import UserModel from "../models/user.model";
import jwt, { JwtPayload } from "jsonwebtoken"

export const authMiddleware = async(req:Request,res:Response,next:NextFunction)=>{
     const token=req.cookies.token || req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({
            message:"unauthorized access. token is missing"
        })
    }

    try{
         const decoded = jwt.verify(token,process.env.JWT_SECRET as string) as JwtPayload;

        const user=await UserModel.findById(decoded.userId)

       if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // 4️⃣ Attach user to request
    (req as any).user = user;

    next();

    }catch(err){
        return res.status(401).json({
            message:"Unauthorized access , token is invalid"
        })
    }
}