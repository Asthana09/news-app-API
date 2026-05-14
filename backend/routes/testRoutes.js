
import express from "express";
import auth from "../middleware/auth.js";


const router = express.Router();

router.get("/", auth,(req, res)=>{
    res.json({
        message: "Protected route accessed successfully",
        userId: req.user
    });
});

export default router;