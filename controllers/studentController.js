import Student from "../models/studentModel.js"
import asyncWrapper from "../middleWares/asyncWrapper.js"
import ApiError from "../erroHandlers/apiError.js"

// Admin creates student and links to parent if provided
export const createStudent = asyncWrapper(async (req, res, next) => {
const { firstName,
         lastName, 
        classLevel, 
      parentContact, 
    admissionNumber } = req.body;
    
  const exists = await Student.findOne({ admissionNumber });
  if (exists) {
    return next( new ApiError ("Admission number exists" , 400))
  }

  const student = await Student.create({ 
    firstName, 
    lastName, 
    classLevel,
     parentContact, 
     admissionNumber });
  res.status(201)
  .json({
     success: true, 
     data: student });
});

// Admin gets all students
export const getAllStudents = asyncWrapper(async (req, res, next) => {
  const students = await Student.find().populate("parent", "phone");
  res.json({ 
    success: true,
     count: students.length, 
     data: students });
});

// Admin get single student
export const getStudent = asyncWrapper(async (req, res, next) => {
  const student = await Student.findById(req.params.id).populate("parent", "phone");
  if (!student){
    return next( new ApiError( "Student not found", 404))
  } 
  res.json({ 
    success: true,
     data: student });
});

// Admin updates student
export const updateStudent = asyncWrapper(async (req, res, next) => {
  const student = await Student.findByIdAndUpdate(req.params.id,
                                                     req.body,
                                                   { new: true, runValidators: true });
  if (!student){
    return next( new ApiError("Student not found"))
  }
  res.json({ 
    success: true, 
    data: student });
});

// Admin deletes student
export const deleteStudent = asyncWrapper(async (req, res, next) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ 
    success: true,
     message: "Student deleted" });
});

// Parent: get their own student's record
export const getMyChild = asyncWrapper(async (req, res, next) => {
  // req.parent populated from authParent middleware
  const parent = req.parent;
  const student = await Student.findById(parent.student).populate("parent", "phone");
  if (!student){
    return next( new ApiError ( "Student not found", 404))
  } 
  res.json({ 
    success: true, 
    data: student });
});
