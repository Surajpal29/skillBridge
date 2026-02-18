import { NextFunction, Request, Response } from "express"

export const authorizeRole=(...role:string[])=>{
    return (req:Request,res:Response,next:NextFunction)=>{
        const user=(req as any).user
        
        if(!user || !role.includes(user.role)){
            return res.status(403).json({
                success:false ,
                 message:`Access denied ${role[0]} only`
            })
        }
        next();
    }
}