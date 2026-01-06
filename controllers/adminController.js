import Admin from "../models/adminModel.js"
import asyncWrapper from "../middleWares/asyncWrapper.js"
import ApiError from "../erroHandlers/apiError.js"
import { signAdminToken} from "../utils/token.js"

export const RegisterAdmin = asyncWrapper( async (req, res, next)=>{
    const {username, email, password} = req.body
    const existingAdmin = await Admin.findOne({email})
    if(existingAdmin){
        return next(new ApiError("email already in use ", 400))
    }

    const admin = await Admin.create({username, email, password})
   
    const token = signAdminToken(admin._id);
    
    res.status(200)
    .json({
        success: true, 
        message: "Admin registered successfully",
        token
    })

})


export const LoginAdmin = asyncWrapper (async (req, res, next)=>{
    const {email, password} =req.body

    const admin = await Admin.findOne({email})
     if(!admin){
        return next (new ApiError("invalid email", 400))
     }

     const isMatch = await admin.comparePassword(password)
     if(!isMatch){
        return next (new ApiError("Invalid password", 400))
     }

     const token = signAdminToken(admin._id)

     res.status(200)
     .json({
        success: true,
        message: "logged in successfully",
        admin,
        token
     })
})