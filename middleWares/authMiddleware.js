import jwt from  "jsonwebtoken"
import Admin from "../models/adminModel.js"
import ApiError from "../erroHandlers/apiError.js"

const authAdmin = async (req, res, next) =>{
     const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return next(new ApiError("Unauthorized access",401))
        }

    const token = authHeader.split(" ")[1]

    try{
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (decoded.role !== "admin"){
        return next(new ApiError("Forbidden", 403));
    }

     const admin = await Admin.findById(decoded._id).select("-password");
    if (!admin)
    {return next( new ApiError ("Not authorized" ,400))}
    req.admin = admin;
      next();
    }catch(err){
        return next(new ApiError("Unauthorized access",401))
    }
}

export default authAdmin



// import jwt from "jsonwebtoken"
// import ApiError from "../erroHandlers/apiError.js"

// const authAdmin = (req, res, next) => {
//   const authHeader = req.headers.authorization

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return next(new ApiError("Unauthorized access", 401))
//   }

//   const token = authHeader.split(" ")[1]

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET)

//     if (decoded.role !== "admin") {
//       return next(new ApiError("Forbidden", 403))
//     }

//     req.admin = decoded
//     next()
//   } catch (err) {
//     return next(new ApiError("Invalid or expired token", 401))
//   }
// }

// export default authAdmin
