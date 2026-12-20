"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postModel = exports.reactionSchema = void 0;
const mongoose_1 = require("mongoose");
exports.reactionSchema = new mongoose_1.Schema({
    userid: { type: mongoose_1.Schema.Types.ObjectId, ref: "user", required: true },
    type: { type: Number, required: true }
}, { _id: false });
const postSchema = new mongoose_1.Schema({
    content: { type: String, trim: true, maxlength: 5000 },
    attachments: { type: [String], default: [] },
    availability: { type: Number, required: true, default: 0 },
    allowComments: { type: Boolean, default: true },
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "user", required: true },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "user" },
    DeletedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "user" },
    deletedAt: Date,
    tags: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "user" }],
    Reaction: { type: [exports.reactionSchema], default: [] }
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
exports.postModel = (0, mongoose_1.model)("Post", postSchema);
//# sourceMappingURL=Post.js.map