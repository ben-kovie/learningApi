import express from "express"
import { 
  createStudent, 
  getAllStudents, 
  getStudent, 
  updateStudent,
  deleteStudent  
} from "../controllers/studentController.js"

import authAdmin from "../middleWares/authMiddleware.js"

const router = express.Router()

// Protect all student routes for admin only
router.use(authAdmin)

// Create a student
router.post("/", createStudent)

// Get all students
router.get("/", getAllStudents)

// Get one student
router.get("/:id", getStudent)

// Update student
router.patch("/:id", updateStudent)

// DELETE student
router.delete("/:id", deleteStudent)

export default router
