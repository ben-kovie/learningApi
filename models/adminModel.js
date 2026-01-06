import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    }
},
{timestamps: true})


//hash password before saving to database
adminSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next()
        const salt = await bcrypt.genSalt(10)
       this.password = await bcrypt.hash(this.password, salt)
})

//compare password method
adminSchema.methods.comparePassword = async function (adminPassword){
    return await bcrypt.compare(adminPassword, this.password)
}

const Admin = mongoose.model("Admin", adminSchema)
export default Admin