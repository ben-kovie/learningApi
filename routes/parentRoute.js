import express from "express"
import {LoginParent,
     requestOtp, 
     verifyOtp} from "../controllers/parentController.js"
import {getMyChild} from "../controllers/studentController.js"
import {getMyChildResults} from "../controllers/resultsController.js"
import {authParent} from "../middleWares/authParentmiddleware.js"
const router = express.Router()

router.post("/Login", LoginParent)
router.post("/request-otp", requestOtp)
router.post("/verify-otp", verifyOtp)
router.get("/my-child", getMyChild)
router.get("/my-child-results", getMyChildResults)


// Protected routes - only accessible by authenticated parents
router.use(authParent)

export default router