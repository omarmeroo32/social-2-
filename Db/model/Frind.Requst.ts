import { model, Schema } from "mongoose";
import type { IRequstFrind } from "../../model/usermodel/user.types.js";

const friendRequestSchema = new Schema<IRequstFrind>({
    from: { type: Schema.Types.ObjectId, ref: "user", required: true },
    to: { type: Schema.Types.ObjectId, ref: "user", required: true },
    status: { type: Number, default: 0, required: true }
}, { timestamps: true, strict: true, strictQuery: true });

friendRequestSchema.index({ from: 1, to: 1 }, { unique: true });

export const FrindRequstModel = model<IRequstFrind>("FriendRequest", friendRequestSchema);
