
import express from "express";
import bcrypt from "bcryptjs";  //use to hash password // compare password securely
import User from "../models/User.js";  
import jwt from "jsonwebtoken";


//mini route handler
const router = express.Router();  

// **********Register
//data send from forntend to backend 
router.post("/register", async (req , res)=>{

    try{
        
     const {name, email, password} = req.body;  // destrucuturing data which is present in req.body(which contains that data)

      //check existing user 
      const existingUser = await User.findOne({email});

      if(existingUser){
        return res.status(400).json({
        message: "User Already Exists"  
        });
      }

      //if not existing then
      //hash Password          till level 10
     const hashedPassword = await bcrypt.hash(password, 10);   //hash this password with security level 10



     //create user
     const user = await User.create({
        name,
        email,
        password:hashedPassword
     });

     res.status(201).json({
        message:"User registered Successfully",
        user
     });

    } catch (error){

        console.log(error);
        res.status(500).json({
             message: error.message
        });
    }
});



// ***************** JWT 
// creating a post API routes for user login
//will receive login data and process it not save it 
router.post("/login", async (req, res)=>{
    try{
        const {email, password} = req.body;

        //find user
        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({
                message:" User not Found"
            });
        }

        //compare password     
        //  bcrypt.compare is a function to compare the hashed and plain password
        // password -> is user password
        //user.password -> hashed pass stored in mongodb
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({
                message:"Invalid Password"
            });
        }

        //create JWT Token
        const token = jwt.sign(          // jwt.sign create token
            {
                id: user._id
            }, 
            process.env.JWT_SECRET,
            {
                expiresIn:"2h"
            }
        );

        //save token in cookie
        res.cookie("token", token,{
            httpOnly : true,
            maxAge: 2*60*60*1000, //2hours
            sameSite:"lax"
        });
            //send token
            res.json({
                message:"Login Successful",
            });
            router.post("/logout", (req,res)=>{
                res.clearCookie("token");
                res.json({
                    message : "Logged out Successfully"
                });
            });

        
    }catch(error){
     res.status(500).json({
        message:error.message
     });
    }
});




export default router;
