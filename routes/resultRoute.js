import express from "express"
import {
    createStudentResultCard,
    getAllStudentResults,
    getStudentResult,
    updateStudentResult,
    deleteStudentResult
} from "../controllers/resultsController.js"

import authAdmin from "../middleWares/authMiddleware.js"

const router = express.Router()

// Protect all result routes for admin only
router.use(authAdmin)

// Create a result
router.post("/createResult", createStudentResultCard)
// Get all results
router.get("/studentResults", getAllStudentResults)
// Get one result
router.get("/studentResult/:id", getStudentResult)
// Update result
router.patch("/studentResult/:id", updateStudentResult)
// DELETE result
router.delete("/studentResult/:id", deleteStudentResult)

export default router