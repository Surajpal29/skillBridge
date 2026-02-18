import express ,{Express} from "express"
import cors from "cors"
import cookieParser  from "cookie-parser"

import  auth from "./routes/auth.routes"
import user from "./routes/user.routes"
import project from "./routes/project.routes"

const app:Express=express();


app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:process.env.HOST_URI || "*"
}))


app.use("/api/auth",auth);
app.use("/api/user",user);
app.use("/api/project",project)





export default app;