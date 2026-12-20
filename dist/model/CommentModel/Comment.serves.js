"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentServes = void 0;
const mongoose_1 = require("mongoose");
const erorHandler_1 = require("../../utils/erorHandler");
const Comment_Repo_1 = require("../../repo/Comment.Repo");
const Post_Repo_1 = require("../../repo/Post.Repo");
const Post_serves_1 = __importDefault(require("../PostModel/Post.serves"));
const AUTHOR_FIELDS = "firstname LastName username profileImage";
class CommentServes {
    CommentRepo = new Comment_Repo_1.CommentRepo();
    PostRepo = new Post_Repo_1.PostRepo();
    populate = [
        { path: "createdBy", select: AUTHOR_FIELDS }
    ];
    // ________________helpers____________//
    // بيجيب الكومنت وبيتأكد إن البوست بتاعه ظاهر لليوزر ده
    async findCommentOrFail(user, commentId) {
        const comment = await this.CommentRepo.findOne({ _id: commentId }, { populate: this.populate });
        if (!comment) {
            throw new erorHandler_1.NotFoundExption("comment not found");
        }
        await Post_serves_1.default.findVisiblePost(user, String(comment.postId));
        return comment;
    }
    //________________Comments________________//
    async createComment(user, postId, data) {
        const post = await Post_serves_1.default.findVisiblePost(user, postId);
        if (!post.allowComments) {
            throw new erorHandler_1.BadRequstExption("comments are closed on this post");
        }
        if (!data.content && !data.attachment) {
            throw new erorHandler_1.BadRequstExption("comment must have a content or attachment!");
        }
        let parentId;
        if (data.commentId) {
            const parent = await this.CommentRepo.findOne({ _id: data.commentId, postId: post._id });
            if (!parent) {
                throw new erorHandler_1.NotFoundExption("the comment you reply to is not on this post");
            }
            parentId = parent._id;
        }
        const commentData = {
            postId: post._id,
            createdBy: user._id
        };
        if (data.content != undefined)
            commentData.content = data.content;
        if (data.attachment != undefined)
            commentData.attachment = data.attachment;
        if (parentId)
            commentData.commentId = parentId;
        const comment = await this.CommentRepo.create(commentData);
        return { data: { comment } };
    }
    async listComments(user, postId, { page, limit, commentId }) {
        const post = await Post_serves_1.default.findVisiblePost(user, postId);
        const filter = { postId: post._id };
        if (commentId) {
            filter.commentId = new mongoose_1.Types.ObjectId(commentId);
        }
        const [comments, total] = await Promise.all([
            this.CommentRepo.find(filter, {
                skip: (page - 1) * limit,
                limit,
                sort: { createdAt: -1 },
                populate: this.populate
            }),
            this.CommentRepo.countDocuments(filter)
        ]);
        return {
            data: {
                comments,
                pagination: {
                    page,
                    limit,
                    total,
                    pages: Math.ceil(total / limit)
                }
            }
        };
    }
    async getComment(user, commentId) {
        const comment = await this.findCommentOrFail(user, commentId);
        return { data: { comment } };
    }
    // صاحب الكومنت بس هو اللي يعدله
    async updateComment(user, commentId, data) {
        if (!data.content && !data.attachment) {
            throw new erorHandler_1.BadRequstExption("comment must have a content or attachment!");
        }
        const comment = await this.CommentRepo.findOne({ _id: commentId });
        if (!comment) {
            throw new erorHandler_1.NotFoundExption("comment not found");
        }
        if (!comment.createdBy.equals(user._id)) {
            throw new erorHandler_1.ForbiddenExption("only the comment owner can update this comment");
        }
        if (data.content !== undefined)
            comment.content = data.content;
        if (data.attachment !== undefined)
            comment.attachment = data.attachment;
        comment.updatedBy = user._id;
        await comment.save();
        return { data: { comment } };
    }
    // صاحب الكومنت أو صاحب البوست
    async deleteComment(user, commentId) {
        const comment = await this.CommentRepo.findOne({ _id: commentId });
        if (!comment) {
            throw new erorHandler_1.NotFoundExption("comment not found");
        }
        const post = await this.PostRepo.findOne({ _id: comment.postId });
        const isCommentOwner = comment.createdBy.equals(user._id);
        const isPostOwner = !!post && post.createdBy.equals(user._id);
        if (!isCommentOwner && !isPostOwner) {
            throw new erorHandler_1.ForbiddenExption("only the comment owner or the post owner can delete this comment");
        }
        const deletedAt = new Date();
        comment.deletedAt = deletedAt;
        comment.DeletedBy = user._id;
        await comment.save();
        // الردود بتتمسح مع الكومنت الأصلي
        await this.CommentRepo.updateMany({ commentId: comment._id }, { $set: { deletedAt, DeletedBy: user._id } });
        return { data: {} };
    }
}
exports.CommentServes = CommentServes;
exports.default = new CommentServes();
//# sourceMappingURL=Comment.serves.js.map