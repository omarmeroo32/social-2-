"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCommentSchema = exports.commentParamsSchema = exports.listCommentsSchema = exports.createCommentSchema = exports.commentFields = exports.MAX_COMMENT_LENGTH = void 0;
const zod_1 = __importDefault(require("zod"));
const validtion_ustels_1 = require("../../utils/validtion.ustels");
exports.MAX_COMMENT_LENGTH = 2000;
exports.commentFields = {
    content: zod_1.default.string().trim().min(1).max(exports.MAX_COMMENT_LENGTH),
    attachment: zod_1.default.string().trim().min(1),
    id: (0, validtion_ustels_1.isObjectId)()
};
exports.createCommentSchema = {
    params: zod_1.default.strictObject({
        postid: exports.commentFields.id
    }),
    body: zod_1.default.strictObject({
        content: exports.commentFields.content.optional(),
        attachment: exports.commentFields.attachment.optional(),
        // لو الكومنت رد على كومنت تاني
        commentId: exports.commentFields.id.optional()
    })
};
exports.listCommentsSchema = {
    params: zod_1.default.strictObject({
        postid: exports.commentFields.id
    }),
    query: zod_1.default.strictObject({
        page: zod_1.default.coerce.number().int().min(1).default(1),
        limit: zod_1.default.coerce.number().int().min(1).max(50).default(10),
        // لو عايز تجيب ردود كومنت معين
        commentId: exports.commentFields.id.optional()
    })
};
exports.commentParamsSchema = {
    params: zod_1.default.strictObject({
        commentid: exports.commentFields.id
    })
};
exports.updateCommentSchema = {
    params: zod_1.default.strictObject({
        commentid: exports.commentFields.id
    }),
    body: zod_1.default.strictObject({
        content: exports.commentFields.content.optional(),
        attachment: exports.commentFields.attachment.optional()
    })
};
//# sourceMappingURL=validdation.js.map