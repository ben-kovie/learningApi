import mongoose from "mongoose";


const parentSchema = new mongoose.Schema({
    
name: { type: String },

phone: { type: String,
     required: true, 
     unique: true },

otpHash: { type: String },

otpExpires: { type: Date },

student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },

createdAt: { type: Date, default: Date.now }
});


export default mongoose.model("Parent", parentSchema);