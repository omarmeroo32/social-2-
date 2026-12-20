"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostServes = void 0;
const mongoose_1 = require("mongoose");
const Post_Types_1 = require("./Post.Types");
const validdation_1 = require("./validdation");
const user_types_1 = require("../usermodel/user.types");
const erorHandler_1 = require("../../utils/erorHandler");
const FrindRequst_repo_1 = require("../../repo/FrindRequst.repo");
const user_repo_1 = require("../../repo/user.repo");
const s3serves_1 = __importDefault(require("../../utils/aws/s3serves"));
const Post_Repo_1 = require("../../repo/Post.Repo");
const Post_Types_2 = require("./Post.Types");
const Comment_Repo_1 = require("../../repo/Comment.Repo");
const reaction_utils_1 = require("../../utils/reaction.utils");
// export interface uploadfile {
//     buffer: Buffer,
//     originalname: string,
//     mimetype: string
// }
const AUTHOR_FIELDS = "firstname LastName username profileImage";
class PostServes {
    userRepo = new user_repo_1.UserRepo();
    FirndRepo = new FrindRequst_repo_1.FrindRepo();
    PostRepo = new Post_Repo_1.PostRepo();
    CommentRepo = new Comment_Repo_1.CommentRepo();
    populate = [
        { path: "createdBy", select: AUTHOR_FIELDS },
        { path: "tags", select: AUTHOR_FIELDS }
    ];
    // ________________helpers____________//
    // صاحب البوست بس هو اللي يعدل أو يمسح
    async finsOnePost(user, postId) {
        const post = await this.PostRepo.findOne({ _id: postId });
        if (!post) {
            throw new erorHandler_1.NotFoundExption("Not Found the post ");
        }
        if (!post.createdBy.equals(user._id)) {
            throw new erorHandler_1.ForbiddenExption("only the post owner can do this");
        }
        return post;
    }
    // بيجيب البوست لو ظاهر لليوزر ده (public / صاحبه / أصدقاء / tagged)
    async findVisiblePost(user, postId, options = {}) {
        const post = await this.PostRepo.findOne({ _id: postId, ...await this.visibilityFilter(user) }, options);
        if (!post) {
            throw new erorHandler_1.NotFoundExption("Not Found the post ");
        }
        return post;
    }
    async getFriendIds(userId) {
        const requests = await this.FirndRepo.find({
            $or: [
                { from: userId },
                { to: userId }
            ],
            status: user_types_1.RequstFrindEnum.accepted
        });
        return requests.map((req) => req.from.equals(userId) ? req.to : req.from);
    }
    async visibilityFilter(user) {
        const frindesid = await this.getFriendIds(user._id);
        return {
            $or: [
                { availability: Post_Types_2.PostAvailabilityEnum.public },
                { createdBy: user._id },
                {
                    availability: Post_Types_2.PostAvailabilityEnum.friends,
                    createdBy: { $in: frindesid }
                },
                { availability: Post_Types_2.PostAvailabilityEnum.onlyme, tags: user._id }
            ]
        };
    }
    //________________Posts________________//
    async uploadAttachments(user, files) {
        if (!files.length) {
            return [];
        }
        return await s3serves_1.default.UploadFiles({
            path: `${user._id}/posts`,
            files
        });
    }
    async validattags(user, tages) {
        const ids = [...new Set(tages)].filter((id) => !user._id.equals(id));
        if (ids.length) {
            const users = await this.userRepo.find({ _id: { $in: ids } });
            if (users.length != ids.length) {
                throw new erorHandler_1.NotFoundExption("some tagges not found!");
            }
        }
        return ids.map((id) => new mongoose_1.Types.ObjectId(id));
    }
    async createPost(user, data, files = []) {
        if (!data.content && !files.length) {
            throw new erorHandler_1.BadRequstExption("post must have a content or file!");
        }
        const tags = data.tags ? await this.validattags(user, data.tags) : [];
        const attachments = await this.uploadAttachments(user, files);
        const postData = {
            createdBy: user._id,
            attachments,
            tags
        };
        if (data.content != undefined)
            postData.content = data.content;
        if (data.availability != undefined)
            postData.availability = data.availability;
        if (data.allowComments != undefined)
            postData.allowComments = data.allowComments;
        const post = await this.PostRepo.create(postData);
        return { data: { post } };
    }
    async listPage(user, { page, limit, userId }) {
        const filter = await this.visibilityFilter(user);
        if (userId) {
            filter.createdBy = new mongoose_1.Types.ObjectId(userId);
        }
        const [posts, total] = await Promise.all([
            this.PostRepo.find(filter, {
                skip: (page - 1) * limit,
                limit,
                sort: { createdAt: -1 },
                populate: this.populate
            }),
            this.PostRepo.countDocuments(filter)
        ]);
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
        };
    }
    // async getPosts(user: Huser) {
    //     const filter = await this.visibilityFilter(user)
    //     const posts = await this.PostRepo.find(filter, {
    //         sort: { createdAt: -1 }
    //     })
    //     return { data: { posts } }
    // }
    async getPost(user, postId) {
        const post = await this.findVisiblePost(user, postId, { populate: this.populate });
        return { data: { post } };
    }
    async updatePost(user, postId, data, file) {
        if (Object.keys(data).length === 0 && !file.length) {
            throw new erorHandler_1.NotFoundExption("the content in failed");
        }
        const post = await this.finsOnePost(user, postId);
        if (data.removeAttchment) {
            const missing = data.removeAttchment.filter((key) => !post.attachments.includes(key));
            if (missing.length) {
                throw new erorHandler_1.BadRequstExption("some attachments not found on this post");
            }
            const toRemove = new Set(data.removeAttchment);
            post.attachments = post.attachments.filter((key) => !toRemove.has(key));
        }
        if (post.attachments.length + file.length > validdation_1.MAX_POST_ATTACHMENTS) {
            throw new erorHandler_1.BadRequstExption(`a post can have at most ${validdation_1.MAX_POST_ATTACHMENTS} attachments`);
        }
        if (!data.content && !post.content && !post.attachments.length && !file.length) {
            throw new erorHandler_1.BadRequstExption("post must have content or attachments");
        }
        if (data.content !== undefined)
            post.content = data.content;
        if (data.availability !== undefined)
            post.availability = data.availability;
        if (data.allowComments !== undefined)
            post.allowComments = data.allowComments;
        if (data.tags)
            post.tags = await this.validattags(user, data.tags);
        post.attachments.push(...await this.uploadAttachments(user, file));
        post.updatedBy = user._id;
        await post.save();
        return { data: { post } };
    }
    async deletedPost(user, postId) {
        const post = await this.finsOnePost(user, postId);
        const deletedAt = new Date();
        post.deletedAt = deletedAt;
        post.DeletedBy = user._id;
        await post.save();
        await this.CommentRepo.updateMany({ postId: post._id }, { $set: { deletedAt, DeletedBy: user._id } });
        return ({
            data: {}
        });
    }
    async react(user, postId, { reaction }) {
        const post = await this.PostRepo.findOne({ _id: postId, ...await this.visibilityFilter(user) });
        if (!post) {
            throw new erorHandler_1.NotFoundExption("NotFound the post");
        }
        const current = post.Reaction.find((r) => r.userid.equals(user._id));
        let updated;
        if (current?.type == reaction) {
            updated = await this.PostRepo.findOneAndUpdate({ _id: post._id }, { $pull: { Reaction: { userid: user._id } } });
        }
        else if (current) {
            updated = await this.PostRepo.findOneAndUpdate({ _id: post._id, "Reaction.userid": user._id }, { $set: { "Reaction.$.type": reaction } });
        }
        else {
            updated = await this.PostRepo.findOneAndUpdate({ _id: post._id }, { $push: { Reaction: { userid: user._id, type: reaction } } });
        }
        if (!updated) {
            throw new erorHandler_1.NotFoundExption("NotFound the post");
        }
        const ownReaction = updated.Reaction.find((item) => item.userid.equals(user._id));
        return {
            data: {
                reaction: ownReaction?.type ?? null,
                reactionsCount: updated.Reaction.length,
                summary: this.reactionSammry(updated.Reaction)
            }
        };
    }
    reactionSammry(reaction) {
        const summry = {};
        for (const { type } of reaction) {
            const name = Post_Types_1.ReactionEnum[type];
            summry[name] = (summry[name] ?? 0) + 1;
        }
        return summry;
    }
    async ReactPipline(user, postId, { reaction }) {
        const post = await this.PostRepo.findOneAndUpdate({ _id: postId, ...await this.visibilityFilter(user) }, (0, reaction_utils_1.toggelaReaction)(user._id, reaction), { returnDocument: "after", updatePipeline: true });
        if (!post) {
            throw new erorHandler_1.NotFoundExption("the post in not find");
        }
        const min = post.Reaction.find((r) => r.userid.equals(user._id));
        return {
            data: {
                reaction: min?.type ?? null,
                reactionsCount: post.Reaction.length,
                summary: this.reactionSammry(post.Reaction)
            }
        };
    }
}
exports.PostServes = PostServes;
exports.default = new PostServes();
//# sourceMappingURL=Post.serves.js.map