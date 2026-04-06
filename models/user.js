import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email : {
            type: String,
            unique: true,
            required: true
        },
        firstName : {
            type: String,
            required: true
        },
        lastName : {
            type: String,
            required: true
        },
        password : {
            type: String,
            required: true
        },
        isAdmin : {
            type: Boolean,
            required: true,
            default: false
        },
        isBlocked : {
            type: Boolean,
            required: true,
            default: false
        },
        isEmailVerified : {
            type: Boolean,
            required: true,
            default: false
        },
        image : {
            type: String,
            required : true,
            default : "/default-profile.png"
        }
    }
)

// create user model for the users collection in the database
const User = mongoose.model("user",userSchema)

export default User;