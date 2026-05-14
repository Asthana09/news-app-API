
import jwt from "jsonwebtoken";


//This auth.js file is a middleware that protects 
// routes by checking whether the user has sent a valid JWT token.



const auth =(req, res, next)=>{
    try{
        const token = req.headers.authorization;
         
        if(!token){
            return res.status(401).json({
                message:"No token provided"
            });
        }

        const decoded = jwt.verify(     //verify token
            token,           
            process.env.JWT_SECRET
        );

        req.user = decoded.id;

        next();
     }
        catch(error){
        res.status(401).json({
            message:"Invalid Token"
        });
    }
};

export default auth;