import express from "express"
import { RegisterAdmin, LoginAdmin } from "../controllers/adminController.js"
import  authAdmin from "../middleWares/authMiddleware.js"
import { createStudent,
     getAllStudents,
      getStudent,
       updateStudent,
        deleteStudent } from "../controllers/studentController.js"

const router = express.Router()

router.post("/register", RegisterAdmin)
router.post("/login", LoginAdmin)

// student management routes

router.post("/students" , createStudent)
router.get("/students", getAllStudents)
router.get("/students/:id", getStudent)
router.patch("/students/:id", updateStudent)
router.delete ("/students/:id", deleteStudent)

// Protected routes  - only accessible by authenticated admins
router.use(authAdmin)

export default router