"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrindRequstModel = void 0;
const mongoose_1 = require("mongoose");
const friendRequestSchema = new mongoose_1.Schema({
    from: { type: mongoose_1.Schema.Types.ObjectId, ref: "user", required: true },
    to: { type: mongoose_1.Schema.Types.ObjectId, ref: "user", required: true },
    status: { type: Number, default: 0, required: true }
}, { timestamps: true, strict: true, strictQuery: true });
friendRequestSchema.index({ from: 1, to: 1 }, { unique: true });
exports.FrindRequstModel = (0, mongoose_1.model)("FriendRequest", friendRequestSchema);
//# sourceMappingURL=Frind.Requst.js.map