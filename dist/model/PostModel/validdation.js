"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactPostSchema = exports.UpdatePost = exports.postParamsSchema = exports.listPostsSchema = exports.createpostSchema = exports.postFields = exports.MAX_POST_ATTACHMENTS = void 0;
const zod_1 = __importDefault(require("zod"));
const Post_Types_1 = require("./Post.Types");
const validtion_ustels_1 = require("../../utils/validtion.ustels");
exports.MAX_POST_ATTACHMENTS = 5;
const toArray = (value) => value === undefined || Array.isArray(value) ? value : [value];
exports.postFields = {
    content: zod_1.default.string().trim().min(1).max(5000),
    // multipart sends numbers as strings
    availability: zod_1.default.coerce.number().pipe(zod_1.default.enum(Post_Types_1.PostAvailabilityEnum)),
    allowComments: zod_1.default.union([zod_1.default.boolean(), zod_1.default.stringbool()]),
    tags: zod_1.default.preprocess(toArray, zod_1.default.array((0, validtion_ustels_1.isObjectId)()).max(20)),
    removeAttachments: zod_1.default.preprocess(toArray, zod_1.default.array(zod_1.default.string().min(1)).max(exports.MAX_POST_ATTACHMENTS)),
    reaction: zod_1.default.enum(Post_Types_1.ReactionEnum),
    id: (0, validtion_ustels_1.isObjectId)()
};
exports.createpostSchema = {
    body: zod_1.default.strictObject({
        content: exports.postFields.content.optional(),
        availability: exports.postFields.availability.optional(),
        allowComments: exports.postFields.allowComments.optional(),
        tags: exports.postFields.tags.optional()
    })
};
exports.listPostsSchema = {
    query: zod_1.default.strictObject({
        page: zod_1.default.coerce.number().int().min(1).default(1),
        limit: zod_1.default.coerce.number().int().min(1).max(50).default(10),
        userId: exports.postFields.id.optional()
    })
};
exports.postParamsSchema = {
    params: zod_1.default.strictObject({
        postid: exports.postFields.id
    })
};
exports.UpdatePost = {
    params: zod_1.default.strictObject({
        postid: exports.postFields.id
    }),
    body: zod_1.default.strictObject({
        content: exports.postFields.content.optional(),
        availability: exports.postFields.availability.optional(),
        allowComments: exports.postFields.allowComments.optional(),
        tags: exports.postFields.tags.optional(),
        removeAttchment: exports.postFields.removeAttachments.optional()
    })
};
exports.reactPostSchema = {
    params: zod_1.default.strictObject({
        postId: exports.postFields.id
    }),
    body: zod_1.default.strictObject({
        reaction: exports.postFields.reaction
    })
};
//# sourceMappingURL=validdation.js.map