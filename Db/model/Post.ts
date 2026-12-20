import { model, Schema } from "mongoose";
import type { IPost, IReaction } from "../../model/PostModel/Post.Types.js";

export const reactionSchema = new Schema<IReaction>({
    userid: { type: Schema.Types.ObjectId, ref: "user", required: true },
    type: { type: Number, required: true }
}, { _id: false });

const postSchema = new Schema<IPost>({
    content: { type: String, trim: true, maxlength: 5000 },
    attachments: { type: [String], default: [] },
    availability: { type: Number, required: true, default: 0 },
    allowComments: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "user", required: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: "user" },
    DeletedBy: { type: Schema.Types.ObjectId, ref: "user" },
    deletedAt: Date,
    tags: [{ type: Schema.Types.ObjectId, ref: "user" }],
    Reaction: { type: [reactionSchema], default: [] }
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

postSchema.pre(["find", "findOne", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery();
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } });
    }
});

export const postModel = model<IPost>("Post", postSchema);
