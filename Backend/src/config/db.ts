import mongoose from "mongoose";



export const ConnectToDB:() => Promise<void> = async()=>{
    await mongoose.connect(process.env.MONGODB_URI as string).then(()=>{
        console.log(`server is connect to the db`);
        
    }).catch((error)=>{
         console.log("Error connecting to DB",error.message);
        process.exit(1)  //agar hamara server data base se connect nhi hota h toh hum yahi per server ko band kr denge
    })
}

