import Parent from "../models/Parent.js";
import asyncWrapper from "../middleWares/asyncWrapper.js";
import { generateOtp } from "../utils/otp.js";
import crypto from "crypto";
import { signParentToken } from "../utils/token.js";
import { sendWhatsApp } from "../utils/whatsapp.js";
import ApiError from "../erroHandlers/apiError.js"


export const requestOtp = asyncWrapper(async (req, res) => {
const { phone } = req.body;
if (!phone){
    return next ( new ApiError ("Phone required", 400))
}

const { otp, hash } = generateOtp();
const expires = Date.now() + 1000 * 60 * 5; // 5 min


let parent = await Parent.findOne({ phone });
if (!parent) {
parent = await Parent.create({ phone, otpHash: hash, otpExpires: expires });
} else {
parent.otpHash = hash;
parent.otpExpires = expires;
await parent.save();
}


// send via WhatsApp (best-effort)
// await sendWhatsApp(phone, `Your OTP is ${otp}`);

console.log("OTP:", otp); // Temporary debug



res.json({ success: true, message: "OTP sent" });
});


export const verifyOtp = asyncWrapper(async (req, res) => {
const { phone, otp } = req.body;
const parent = await Parent.findOne({ phone });
if (!parent){
    return next ( new ApiError ("Invalid phone or otp", 400))
}
  
if (parent.otpExpires < Date.now()) {
    return next ( new ApiError ("OTP expired", 400))
}

const hash = crypto.createHash("sha256").update(otp).digest("hex");
if (hash !== parent.otpHash){
    return next ( new ApiError ("Invalid OTP", 400))
}

// clear otp
parent.otpHash = null;
parent.otpExpires = null;
await parent.save();


const token = signParentToken(parent._id);
res.json({ success: true, token });
});