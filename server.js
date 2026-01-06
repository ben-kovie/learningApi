import dotenv from "dotenv"
import app from "./app.js"
import connectDB from "./config/connectDB.js"

dotenv.config({path:"./config/config.env"})

// define port 
const port = process.env.PORT || 3000

// connect to database
connectDB()

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})