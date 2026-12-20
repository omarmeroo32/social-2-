import { model, Schema } from "mongoose";

import { type IUser, Enumprovaid, EnumGender, EnumRole } from "../../model/usermodel/user.types.js"
import { decryption, encryption } from "../../utils/security/encryption.js";



const userScema = new Schema<IUser>({
    firstname: {
        type: String,
        required: true
    },
    LastName: {
        type: String,
        required: true
    },
    age: Number,
    bio: {
        type: String,
        max: 160,
        min: 10
    },
    username: {
        type: String,
        required: function (this: IUser) {
            return this.provaid === Enumprovaid.system;
        }
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    Gander: {
        type: Number,
        enum: EnumGender,
        default: EnumGender.male
    },
    provaid: {
        type: Number,
        enum: Enumprovaid,
        default: Enumprovaid.system
    },
    phone: {

        type: String,
        set(value: string) {
            return encryption(value);
        },
        get(value: string) {
            return decryption(value);
        }

    },
    role: {
        type: Number,
        enum: EnumRole,
        default: EnumRole.user
    },

    // otp: otpSchema,
    blocedAt: Date,
    passwerd: {
        type: String,
        required: function (this: IUser) {
            return this.provaid === Enumprovaid.system;
        }
    },
    deletedAt: {
        type: Date
    },
    profileImage: {
        type: String
    },
    isVerified: {
        type: Date
    }

}, {
    strict: true,
    strictQuery: true,
    timestamps: true,
    optimisticConcurrency: true,
    toJSON: {
        virtuals: true,
        getters: true
    },
    toObject: {
        virtuals: true,
        getters: true
    }

})




export const userModel = model<IUser>("user", userScema)