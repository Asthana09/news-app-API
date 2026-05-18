
// 1st
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";


dotenv.config();
//2nd
// creating express application76
const app = express();


//3rd
//allows frontend and backend to communicate when running on different ports
app.use(cors({
    origin: "http://localhost:5173",
    credentials : true
}));
//midleware setup -> telling express - before reaching API , run these functions first
app.use(express.json());    //this middleware converts incoming JSON data into js object format 
app.use(cookieParser());




//5th
//Mongo DB connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch((err)=> console.log(err));


//4th
app.get("/", (req, res)=> {
    res.send("Backend Running");
});


//6th
//add route
//all the routes inside authRoutes will start with prefix "/api/auth"
app.use("/api/auth", authRoutes);


app.use("/api/test", testRoutes);
app.use("/api/news", newsRoutes);


app.listen(5000, () => {
    console.log("server running on port 5000");
});
