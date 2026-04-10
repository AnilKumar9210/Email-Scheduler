import mongoose, { Schema } from "mongoose";

const userSchema = new Schema ({
    userName:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
    },
    otp:{
        type:String
    },
    otpExpiry:{
        type:Date
    },
    userProfile: {
        type: String,
        default: ""
    }
})

export default mongoose.model ("user",userSchema)