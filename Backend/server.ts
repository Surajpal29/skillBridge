// const apps=require("./src/app");
import app from "./src/app"
import { config } from "dotenv";
import {ConnectToDB} from "./src/config/db"

config()
const PORT=process.env.PORT ||5001

ConnectToDB();



app.listen(PORT ,()=>{
    console.log(`server is listining to port : ${PORT}`);
    
})


