import { Request,Response } from "express";
import UserModel from "../models/user.model";
import jwt from "jsonwebtoken";

interface IResponse{
    success:Boolean,
    message:string,
    data?:object
}

export const registerUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, email, password } = req.body;

    // 1️⃣ Basic Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      } as IResponse);
    }

    // 2️⃣ Check if user already exists
    const isUserExist = await UserModel.findOne({ email });

    if (isUserExist) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      } as IResponse);
    }

    // 3️⃣ Create new user
    const user = await UserModel.create({
      name,
      email,
      password,
    });

    const token =jwt.sign({userId:user._id},process.env.JWT_SECRET as string,{expiresIn:"3d"})

     // 5️⃣ Set HttpOnly Cookie (More Secure)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });

    // 4️⃣ Send response (password automatically hashed by middleware)
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    } as IResponse);
  } catch (error) {
    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as IResponse);
  }
};


const loginUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      } as IResponse);
    }

    // 2️⃣ Find user + select password
    const user = await UserModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User does not exist!",
      } as IResponse);
    }

    // 3️⃣ Compare password
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      } as IResponse);
    }

    // 4️⃣ Success response (without password)
    user.password = undefined as any;

    const token =jwt.sign({userId:user._id},process.env.JWT_SECRET as string,{expiresIn:"3d"})

     // 5️⃣ Set HttpOnly Cookie (More Secure)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    })

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data:{
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        isVerified:user.isVerified,
        rating:user.rating,
        githublink:user.githubLink

      },
    } as IResponse);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error,
    } as IResponse);
  }
};


const logoutUserController=async(req:Request,res:Response)=>{
    try{
        res.cookie("token","",{
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            expires:new Date(0),  //imediately expire
        })

        return res.status(200).json({success:true, message:"Logged out succesfully"} as IResponse)
    }catch(error){
        return res.status(500).json({success:false, message:"Logout failed"} as IResponse)
        
    }
}

const getMeController=async(req:Request,res:Response)=>{
    try{
        const user=(req as any).user 

        return res.status(200).json({
            success:true,
            message:"logged in user data",
            data:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                isVerified:user.isVerified,
                rating:user.rating,
                githublink:user.githubLink
            }} as IResponse)
    }catch(errror){
        return res.status(500).json({success:false,message:"failed to fetch user"} as IResponse)
    }
}

export default {registerUserController,loginUserController,logoutUserController,getMeController}