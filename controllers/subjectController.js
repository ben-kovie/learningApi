import Subject from "../models/subjectModel.js"
import asyncWrapper from "../middleWares/asyncWrapper.js"
import ApiError from "../erroHandlers/apiError.js"

export const createSubject = asyncWrapper ( async (req, res, next)=>{
    const {name} = req.body
   if(!name){
    return next ( new ApiError ("subject name is required", 400))
   }

   const existingSubject = await Subject.findOne()
   if(existingSubject){
    return next ( new ApiError ( "Subject already exists" , 404))
   }

   const subject = await Subject.create({name})
   res.status(201)
   .json({
    success: true, 
    subject
   })
})

export const getAllSubjects = asyncWrapper ( async (req, res, next)=>{
    const subjects = await Subject.find().populate("parent", "phone")
    res.status(200)
    .json({
        success: true,
        count: subjects.length,
        subjects
    })
})

export const getSubject = asyncWrapper ( async (req, res, next)=>{
       const subject = await Subject.findById(req.params._id).populate("parent", "phone")
       if(!subject){
        return next ( new ApiError ("Subject not found", 404))
       }
       res.status(200)
       .json({
        success: true,
        subject
       })
})

export const updateSubject = asyncWrapper ( async (req, res, next)=>{
    const subject = await Subject.findByIdAndUpdate(req.params._id)
    if(!subject){
        return next ( new ApiError ("Subject not found", 404))
    }
    res.status(200)
    .json({
        success: true,
        subject
    })
})

export const deleteSubject = asyncWrapper ( async (req, res, next )=>{
    const subject = await Subject.findByIdAndDelete (req.params._id)
    if(!subject){
        return next ( new ApiError ("Subject not found", 404))
    }

    await subject.findByIdAndDelete(req.params._id)

    res.status(200)
    .json({
        success: true,
        message: "Subject deleted successfully"
    })
})