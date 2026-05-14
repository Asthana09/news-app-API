
import mongoose from "mongoose";

const newsCacheSchema = new mongoose.Schema({
    query:{
        type: String,
        required: true,
        unique: true
    },
    data:{
        type:Object,
        required: true
    },
    createdAt:{
        type:Date,
        default:Date.now
            
    }
});

const NewsCache = mongoose.model("NewsCache", newsCacheSchema);

export default NewsCache;