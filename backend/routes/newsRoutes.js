import express from "express";
import axios from "axios";
import NewsCache from "../models/NewsCache.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/:query", auth, async(req, res)=>{
    try{
        const{query} = req.params;

        const oneHour = 60 * 60 * 1000;

        //Check existing cache
        const existing = await NewsCache.findOne({query});

        if (existing){
         const age = Date.now() - new Date(existing.createdAt).getTime();

        // if cache is less than 1 hr old , return it
        if (age < oneHour){
            return res.json({
                source:"cache",
                data: existing.data
            });
        }
        }


        //Fetch Fresh news from NewsAPI
        const response = await axios.get(
            `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${process.env.NEWS_API_KEY}`
        );


        //Save or update cache 
        const saved = await NewsCache.findOneAndUpdate(
            { query },
            {
                query,
                data : response.data,
                createdAt: new Date()
            },
            {
                upsert: true,
                new: true
            }
        );
        res.json({
            source: "api",
            data: saved.data
        });
    } catch (error){
        res.status(500).json({
            message: error.message
        });
    }
});
export default router;