import { model, Schema } from "mongoose";
import { IComment } from "../../model/CommentModel/Comments.Types";
import { reactionSchema } from "./Post";



const commentSchema = new Schema<IComment>({
    content: {
        type: String,
        // require: true,
        trim: true,
        minLength: 1,
        maxLength: 2000,
        required: function (this: IComment) {
            return !this.attachment
        }
    },

    attachment: String,
    postId: {
        type: Schema.Types.ObjectId,
        ref: "Post",
        required: true
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    updatedBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
    },
    DeletedBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
    },
    commentId: {
        type: Schema.Types.ObjectId,
        ref: "Comment"
    },
    Tags: [{
        type: Schema.Types.ObjectId,
        ref: "user"
    }],
    reaction: {
        type: [reactionSchema],
        default: []
    },
    deletedAt: Date,


}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})


commentSchema.index({ postId: 1, commentId: 1, createdAt: -1 })

commentSchema.virtual("replies", {
    ref: "Comment",
    localField: "_id",
    foreignField: "commentId"
})

commentSchema.virtual("repliesCount", {
    ref: "Comment",
    localField: "_id",
    foreignField: "commentId",
    count: true
})


commentSchema.pre(["findOne", "find", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery()
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } })
    }
})


export const commentModel = model<IComment>("Comment", commentSchema)