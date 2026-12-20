import { QueryFilter, Types } from "mongoose";
import { IComment } from "./Comments.Types";
import { listCommentsData, TCreateComment, TUpdateComment } from "./validdation";
import { Huser } from "../usermodel/user.types";
import { BadRequstExption, ForbiddenExption, NotFoundExption } from "../../utils/erorHandler";
import { CommentRepo } from "../../repo/Comment.Repo";
import { PostRepo } from "../../repo/Post.Repo";
import PostServes from "../PostModel/Post.serves";



const AUTHOR_FIELDS = "firstname LastName username profileImage"

export class CommentServes {
    private CommentRepo = new CommentRepo()
    private PostRepo = new PostRepo()

    private readonly populate = [
        { path: "createdBy", select: AUTHOR_FIELDS }
    ]

    // ________________helpers____________//

    // بيجيب الكومنت وبيتأكد إن البوست بتاعه ظاهر لليوزر ده
    private async findCommentOrFail(user: Huser, commentId: string) {
        const comment = await this.CommentRepo.findOne({ _id: commentId }, { populate: this.populate })
        if (!comment) {
            throw new NotFoundExption("comment not found")
        }
        await PostServes.findVisiblePost(user, String(comment.postId))
        return comment
    }


    //________________Comments________________//

    async createComment(user: Huser, postId: string, data: TCreateComment) {
        const post = await PostServes.findVisiblePost(user, postId)

        if (!post.allowComments) {
            throw new BadRequstExption("comments are closed on this post")
        }
        if (!data.content && !data.attachment) {
            throw new BadRequstExption("comment must have a content or attachment!")
        }

        let parentId: Types.ObjectId | undefined
        if (data.commentId) {
            const parent = await this.CommentRepo.findOne({ _id: data.commentId, postId: post._id })
            if (!parent) {
                throw new NotFoundExption("the comment you reply to is not on this post")
            }
            parentId = parent._id
        }

        const commentData: Partial<IComment> = {
            postId: post._id,
            createdBy: user._id
        }
        if (data.content != undefined) commentData.content = data.content
        if (data.attachment != undefined) commentData.attachment = data.attachment
        if (parentId) commentData.commentId = parentId

        const comment = await this.CommentRepo.create(commentData)
        return { data: { comment } }
    }


    async listComments(user: Huser, postId: string, { page, limit, commentId }: listCommentsData) {
        const post = await PostServes.findVisiblePost(user, postId)

        const filter: QueryFilter<IComment> = { postId: post._id }
        if (commentId) {
            filter.commentId = new Types.ObjectId(commentId)
        }

        const [comments, total] = await Promise.all([
            this.CommentRepo.find(filter, {
                skip: (page - 1) * limit,
                limit,
                sort: { createdAt: -1 },
                populate: this.populate
            }),
            this.CommentRepo.countDocuments(filter)
        ])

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
        }
    }


    async getComment(user: Huser, commentId: string) {
        const comment = await this.findCommentOrFail(user, commentId)
        return { data: { comment } }
    }


    // صاحب الكومنت بس هو اللي يعدله
    async updateComment(user: Huser, commentId: string, data: TUpdateComment) {
        if (!data.content && !data.attachment) {
            throw new BadRequstExption("comment must have a content or attachment!")
        }

        const comment = await this.CommentRepo.findOne({ _id: commentId })
        if (!comment) {
            throw new NotFoundExption("comment not found")
        }
        if (!comment.createdBy.equals(user._id)) {
            throw new ForbiddenExption("only the comment owner can update this comment")
        }

        if (data.content !== undefined) comment.content = data.content
        if (data.attachment !== undefined) comment.attachment = data.attachment
        comment.updatedBy = user._id
        await comment.save()

        return { data: { comment } }
    }


    // صاحب الكومنت أو صاحب البوست
    async deleteComment(user: Huser, commentId: string) {
        const comment = await this.CommentRepo.findOne({ _id: commentId })
        if (!comment) {
            throw new NotFoundExption("comment not found")
        }

        const post = await this.PostRepo.findOne({ _id: comment.postId })
        const isCommentOwner = comment.createdBy.equals(user._id)
        const isPostOwner = !!post && post.createdBy.equals(user._id)

        if (!isCommentOwner && !isPostOwner) {
            throw new ForbiddenExption("only the comment owner or the post owner can delete this comment")
        }

        const deletedAt = new Date()
        comment.deletedAt = deletedAt
        comment.DeletedBy = user._id
        await comment.save()

        // الردود بتتمسح مع الكومنت الأصلي
        await this.CommentRepo.updateMany(
            { commentId: comment._id },
            { $set: { deletedAt, DeletedBy: user._id } }
        )

        return { data: {} }
    }
}



export default new CommentServes()
