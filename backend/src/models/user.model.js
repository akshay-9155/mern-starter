import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true,
            index: true
        },

        password: {
            type: String,
            required: true,
            select: false
        },

        role: {
            type: String,
            enum: ["USER", "ADMIN"],
            default: "USER"
        },

        isActive: {
            type: Boolean,
            default: true
        },

        isDeleted: {
            type: Boolean,
            default: false,
            index: true
        },

        deletedAt: {
            type: Date,
            default: null
        },

        lastLoginAt: {
            type: Date
        },
        
        refreshToken: {
            type: String,
            select: false
        },

        refreshTokenIssuedAt: {
            type: Date,
            select: false
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ isDeleted: 1, createdAt: -1 });

const User = mongoose.model("User", userSchema);

export default User;
