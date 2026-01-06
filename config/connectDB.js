import mongoose from "mongoose"

const connectDB = async () =>{
    try{
        const DB = process.env.MONGO_URL
       await mongoose.connect(DB, {})
        console.log("Database connected successfully");
    }catch(err)
    {
        console.log("failed to connnect to database")
    }
}

export default connectDB