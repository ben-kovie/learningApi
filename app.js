import express from "express"
import cors from "cors"
import morgan from "morgan"
import studentRoutes from "./routes/studentRoute.js"
import adminRoutes from "./routes/adminRoute.js"
import resultRoute from "./routes/resultRoute.js"
import generalErrorHandler from "./erroHandlers/generalErrorHandler.js"


// initalaize express app
const app = express()

// express json middleware
app.use(express.json())
app.use(cors())
app.use(morgan("dev"))

//define student routes
app.use("/api/v1/app", studentRoutes)

//define result routes
app.use("/api/v1/results", resultRoute)

//define admin routes
app.use("/api/v1/admin", adminRoutes)

// general error handler middlware
app.use(generalErrorHandler)


export default app