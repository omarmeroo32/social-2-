import { QueryFilter, QueryOptions, Types } from "mongoose";
import { IPost, IReaction, ReactionEnum } from "./Post.Types";
import { listPostsData, MAX_POST_ATTACHMENTS, reactPostData, TCreatePost, UpdatePost } from "./validdation";
import { Huser, RequstFrindEnum } from "../usermodel/user.types";
import { BadRequstExption, ForbiddenExption, NotFoundExption } from "../../utils/erorHandler";
import { FrindRepo } from "../../repo/FrindRequst.repo";
import { UserRepo } from "../../repo/user.repo";
import s3serves from "../../utils/aws/s3serves";
import { PostRepo } from "../../repo/Post.Repo";
import { PostAvailabilityEnum } from "./Post.Types";
import { CommentRepo } from "../../repo/Comment.Repo";
import { toggelaReaction } from "../../utils/reaction.utils";




// export interface uploadfile {
//     buffer: Buffer,
//     originalname: string,
//     mimetype: string

// }

const AUTHOR_FIELDS = "firstname LastName username profileImage"

export class PostServes {
    private userRepo = new UserRepo()
    private FirndRepo = new FrindRepo()
    private PostRepo = new PostRepo()
    private CommentRepo = new CommentRepo()

    private readonly populate = [
        { path: "createdBy", select: AUTHOR_FIELDS },
        { path: "tags", select: AUTHOR_FIELDS }
    ]

    // ________________helpers____________//
    // صاحب البوست بس هو اللي يعدل أو يمسح
    private async finsOnePost(user: Huser, postId: string) {
        const post = await this.PostRepo.findOne({ _id: postId })
        if (!post) {
            throw new NotFoundExption("Not Found the post ")
        }
        if (!post.createdBy.equals(user._id)) {
            throw new ForbiddenExption("only the post owner can do this")
        }
        return post
    }

    // بيجيب البوست لو ظاهر لليوزر ده (public / صاحبه / أصدقاء / tagged)
    async findVisiblePost(user: Huser, postId: string, options: QueryOptions<IPost> = {}) {
        const post = await this.PostRepo.findOne({ _id: postId, ...await this.visibilityFilter(user) }, options)
        if (!post) {
            throw new NotFoundExption("Not Found the post ")
        }
        return post
    }


    private async getFriendIds(userId: Types.ObjectId) {
        const requests = await this.FirndRepo.find({
            $or: [
                { from: userId },
                { to: userId }
            ],
            status: RequstFrindEnum.accepted
        })
        return requests.map((req) => req.from.equals(userId) ? req.to : req.from)
    }

    private async visibilityFilter(user: Huser): Promise<QueryFilter<IPost>> {
        const frindesid = await this.getFriendIds(user._id)
        return {
            $or: [
                { availability: PostAvailabilityEnum.public },
                { createdBy: user._id },
                {
                    availability: PostAvailabilityEnum.friends,
                    createdBy: { $in: frindesid }
                },
                { availability: PostAvailabilityEnum.onlyme, tags: user._id }
            ]
        }
    }


    //________________Posts________________//

    async uploadAttachments(user: Huser, files: Express.Multer.File[]) {
        if (!files.length) {
            return []
        }
        return await s3serves.UploadFiles({
            path: `${user._id}/posts`,
            files
        })
    }

    async validattags(user: Huser, tages: string[]) {
        const ids = [...new Set(tages)].filter((id) => !user._id.equals(id))
        if (ids.length) {
            const users = await this.userRepo.find({ _id: { $in: ids } })
            if (users.length != ids.length) {
                throw new NotFoundExption("some tagges not found!")
            }
        }
        return ids.map((id) => new Types.ObjectId(id))
    }

    async createPost(user: Huser, data: TCreatePost, files: Express.Multer.File[] = []) {
        if (!data.content && !files.length) {
            throw new BadRequstExption("post must have a content or file!")
        }
        const tags = data.tags ? await this.validattags(user, data.tags) : []
        const attachments = await this.uploadAttachments(user, files)


        const postData: Partial<IPost> = {
            createdBy: user._id,
            attachments,
            tags
        }
        if (data.content != undefined) postData.content = data.content
        if (data.availability != undefined) postData.availability = data.availability
        if (data.allowComments != undefined) postData.allowComments = data.allowComments


        const post = await this.PostRepo.create(postData)
        return { data: { post } }

    }

    async listPage(user: Huser, { page, limit, userId }: listPostsData) {
        const filter: QueryFilter<IPost> = await this.visibilityFilter(user)
        if (userId) {
            filter.createdBy = new Types.ObjectId(userId)
        }
        const [posts, total] = await Promise.all([
            this.PostRepo.find(filter, {
                skip: (page - 1) * limit,
                limit,
                sort: { createdAt: -1 },
                populate: this.populate

            }),
            this.PostRepo.countDocuments(filter)
        ])
        return {
            data: {
                posts,
                pagination: {
                    page,
                    limit,
                    total,
                    pages: Math.ceil(total / limit)
                }
            }

        }
    }

    // async getPosts(user: Huser) {
    //     const filter = await this.visibilityFilter(user)
    //     const posts = await this.PostRepo.find(filter, {
    //         sort: { createdAt: -1 }
    //     })
    //     return { data: { posts } }
    // }

    async getPost(user: Huser, postId: string) {
        const post = await this.findVisiblePost(user, postId, { populate: this.populate })
        return { data: { post } }
    }

    async updatePost(user: Huser, postId: string, data: UpdatePost, file: Express.Multer.File[]) {
        if (Object.keys(data).length === 0 && !file.length) {
            throw new NotFoundExption("the content in failed")
        }


        const post = await this.finsOnePost(user, postId)

        if (data.removeAttchment) {
            const missing = data.removeAttchment.filter((key) => !post.attachments.includes(key))
            if (missing.length) {
                throw new BadRequstExption("some attachments not found on this post")
            }
            const toRemove = new Set(data.removeAttchment)
            post.attachments = post.attachments.filter((key) => !toRemove.has(key))
        }

        if (post.attachments.length + file.length > MAX_POST_ATTACHMENTS) {
            throw new BadRequstExption(`a post can have at most ${MAX_POST_ATTACHMENTS} attachments`)
        }
        if (!data.content && !post.content && !post.attachments.length && !file.length) {
            throw new BadRequstExption("post must have content or attachments")
        }

        if (data.content !== undefined) post.content = data.content
        if (data.availability !== undefined) post.availability = data.availability
        if (data.allowComments !== undefined) post.allowComments = data.allowComments
        if (data.tags) post.tags = await this.validattags(user, data.tags)

        post.attachments.push(...await this.uploadAttachments(user, file))
        post.updatedBy = user._id
        await post.save()

        return { data: { post } }

    }

    async deletedPost(user: Huser, postId: string) {
        const post = await this.finsOnePost(user, postId)
        const deletedAt = new Date()
        post.deletedAt = deletedAt
        post.DeletedBy = user._id
        await post.save()

        await this.CommentRepo.updateMany(
            { postId: post._id },
            { $set: { deletedAt, DeletedBy: user._id } }
        )
        return ({
            data: {}
        })
    }


    async react(user: Huser, postId: string, { reaction }: reactPostData) {
        const post = await this.PostRepo.findOne({ _id: postId, ...await this.visibilityFilter(user) })

        if (!post) {
            throw new NotFoundExption("NotFound the post")
        }

        const current = post.Reaction.find((r) => r.userid.equals(user._id))
        let updated
        if (current?.type == reaction) {
            updated = await this.PostRepo.findOneAndUpdate(
                { _id: post._id },
                { $pull: { Reaction: { userid: user._id } } }
            )
        } else if (current) {
            updated = await this.PostRepo.findOneAndUpdate(
                { _id: post._id, "Reaction.userid": user._id },
                { $set: { "Reaction.$.type": reaction } }
            )

        } else {
            updated = await this.PostRepo.findOneAndUpdate(
                { _id: post._id },
                { $push: { Reaction: { userid: user._id, type: reaction } } }
            )
        }

        if (!updated) {
            throw new NotFoundExption("NotFound the post")
        }
        const ownReaction = updated.Reaction.find((item) => item.userid.equals(user._id))
        return {
            data: {
                reaction: ownReaction?.type ?? null,
                reactionsCount: updated.Reaction.length,
                summary: this.reactionSammry(updated.Reaction)
            }
        }

    }



    private reactionSammry(reaction: IReaction[]) {
        const summry: Partial<Record<keyof typeof ReactionEnum, number>> = {}
        for (const { type } of reaction) {
            const name = ReactionEnum[type] as keyof typeof ReactionEnum
            summry[name] = (summry[name] ?? 0) + 1
        }
        return summry
    }

    async ReactPipline(user: Huser, postId: string, { reaction }: reactPostData) {
        const post = await this.PostRepo.findOneAndUpdate(
            { _id: postId, ...await this.visibilityFilter(user) },
            toggelaReaction(user._id, reaction),
            { returnDocument: "after", updatePipeline: true }
        )

        if (!post) {
            throw new NotFoundExption("the post in not find")
        }

        const min = post.Reaction.find((r) => r.userid.equals(user._id))
        return {
            data: {
                reaction: min?.type ?? null,
                reactionsCount: post.Reaction.length,
                summary: this.reactionSammry(post.Reaction)
            }
        }

    }
}



export default new PostServes()