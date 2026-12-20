"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentModel = void 0;
const mongoose_1 = require("mongoose");
const Post_1 = require("./Post");
const commentSchema = new mongoose_1.Schema({
    content: {
        type: String,
        // require: true,
        trim: true,
        minLength: 1,
        maxLength: 2000,
        required: function () {
            return !this.attachment;
        }
    },
    attachment: String,
    postId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Post",
        required: true
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
    },
    DeletedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
    },
    commentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Comment"
    },
    Tags: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "user"
        }],
    reaction: {
        type: [Post_1.reactionSchema],
        default: []
    },
    deletedAt: Date,
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
commentSchema.index({ postId: 1, commentId: 1, createdAt: -1 });
commentSchema.virtual("replies", {
    ref: "Comment",
    localField: "_id",
    foreignField: "commentId"
});
commentSchema.virtual("repliesCount", {
    ref: "Comment",
    localField: "_id",
    foreignField: "commentId",
    count: true
});
commentSchema.pre(["findOne", "find", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery();
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } });
    }
});
exports.commentModel = (0, mongoose_1.model)("Comment", commentSchema);
//# sourceMappingURL=Comment.js.map