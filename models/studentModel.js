import mongoose from "mongoose"

const studentSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },

    lastName: {
        type: String,
        required: true
    },

    classLevel: {
        type: String, 
        required: true
    },

    parentContact: {
        type: String,
        required: true
    },

    admissionNumber: {
    type: String,
    required: true,
    unique: true
}
,

    parent: { type: mongoose.Schema.Types.ObjectId, ref: "Parent" }
},

{timestamps: true})

const Student = mongoose.model("Student", studentSchema)

export default Student

