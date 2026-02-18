import { Request, Response } from "express";
import UserModel from "../models/user.model";
import mongoose from "mongoose";

const getAllUserController=async(req:Request,res:Response)=>{
     try{
        const users=await UserModel.find().select("-password")

        return res.status(200).json({
             success:true,
             count:users.length,
             data:{
                users
             }
        })
        }catch (error) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch users",
            })
        }
}

const getUserByIdController=async(req:Request,res:Response)=>{
    try{
        const id=req.params.id as string
        console.log(id);
        

        // 1️⃣ Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await UserModel.findById(id).select("-password")
    console.log(user);
    

    if (!user) {
        return res.status(404).json({
        success: false,
        message: "User not found",
        });
    }

    return res.status(200).json({
      success: true,
      user,
    });
    }catch(error){
         return res.status(500).json({
            success: false,
            message: "Failed to fetch user profile",
        });
    }
}

const updateUserController=async(req:Request,res:Response)=>{
    try{
        const id=req.params.id as string

        const loggedInUser=(req as any).user 

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID",
            });
        }

         // 2️⃣ Authorization Check
        if (
           loggedInUser.role !== "admin" &&
           loggedInUser._id.toString() !== id
        ) {
            return res.status(403).json({
               success: false,
               message: "Access denied",
            });
        }

        // prevent password from here
        if(req.body.password){
            delete req.body.password
        }

        // update user
        const updatedUser=await UserModel.findByIdAndUpdate(id,req.body,
            {new:true, runValidators:true}
        ).select("-password")

        if(!updatedUser){
             return res.status(400).json({
                success:false,
                message:"user not found"
             })
        }

        return res.status(200).json({
            success:true,
            message:"profile updated succesfully",
            data:{
                updatedUser
            }
    })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"failed to update profile"
        })
    }
}

const deleteUserController=async(req:Request,res:Response)=>{
    try{
        const id=req.params.is as string


        const loggedInUser = (req as any).user;

    // 1️⃣ Check ID validity
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    // 2️⃣ Check Admin Role
    if (loggedInUser.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }
    
     // 3️⃣ Find and delete user
    const deletedUser = await UserModel.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete user",
    });
}
}


export default {getAllUserController,getUserByIdController,updateUserController,deleteUserController}