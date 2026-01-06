import jwt from "jasonwebtoken"
import Parent from "../models/parentModel.js"
import ApiError from "../erroHandlers/apiError.js"

const authParent = async (req, res, next) =>{
    const authHeader = req.headers.authorization
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return next ( new ApiError ("Unauthorized access", 401))
    }

    const token = authHeader.split(" ")[1]

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (decoded.role !== "parent") {
        return next( new ApiError("Forbidden", 403))
    }
         
    const parent = await Parent.findById(decoded._id).populate("student");
    if (!parent){
        return next ( new ApiError ("Not authorized", 400))
    }
    req.parent = parent;
    next();

    }catch(err){
        return next (new ApiError ("Unaauthorized access" , 401))
    }
}

export default authParent