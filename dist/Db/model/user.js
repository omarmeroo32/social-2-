"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = void 0;
const mongoose_1 = require("mongoose");
const user_types_js_1 = require("../../model/usermodel/user.types.js");
const encryption_js_1 = require("../../utils/security/encryption.js");
const userScema = new mongoose_1.Schema({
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
        required: function () {
            return this.provaid === user_types_js_1.Enumprovaid.system;
        }
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    Gander: {
        type: Number,
        enum: user_types_js_1.EnumGender,
        default: user_types_js_1.EnumGender.male
    },
    provaid: {
        type: Number,
        enum: user_types_js_1.Enumprovaid,
        default: user_types_js_1.Enumprovaid.system
    },
    phone: {
        type: String,
        set(value) {
            return (0, encryption_js_1.encryption)(value);
        },
        get(value) {
            return (0, encryption_js_1.decryption)(value);
        }
    },
    role: {
        type: Number,
        enum: user_types_js_1.EnumRole,
        default: user_types_js_1.EnumRole.user
    },
    // otp: otpSchema,
    blocedAt: Date,
    passwerd: {
        type: String,
        required: function () {
            return this.provaid === user_types_js_1.Enumprovaid.system;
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
});
exports.userModel = (0, mongoose_1.model)("user", userScema);
//# sourceMappingURL=user.js.map