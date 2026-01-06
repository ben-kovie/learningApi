import express from "express"
import {createSubject,
    getAllSubjects,
    getSubject,
    updateSubject,
    deleteSubject
} from "../controllers/subjectController.js"

import authAdmin from "../middleWares/authMiddleware.js"

const router = express.Router()

// Protect all subject routes for admin only
router.use(authAdmin)

// Create a subject
router.post("/", createSubject)
// Get all subjects
router.get("/", getAllSubjects)
// Get one subject
router.get("/:id", getSubject)
// Update subject
router.patch("/:id", updateSubject)
// DELETE subject
router.delete("/:id", deleteSubject)

export default router