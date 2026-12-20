"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Commentroutes = exports.CommentRouter = void 0;
const express_1 = require("express");
const validation_1 = require("../../middelware/validation");
const validdation_1 = require("./validdation");
const auth_1 = require("../../middelware/auth");
const Comment_serves_1 = __importDefault(require("./Comment.serves"));
const handler_Success_1 = __importDefault(require("../../utils/handler.Success"));
exports.CommentRouter = (0, express_1.Router)();
exports.Commentroutes = {
    base: "/comments", // base
    onPost: "/post/:postid", // post || get   (كل كومنتات بوست / إضافة كومنت)
    one: "/:commentid" // get || patch || delete
};
exports.CommentRouter.route(exports.Commentroutes.onPost)
    .post(auth_1.auth, (0, validation_1.validation)(validdation_1.createCommentSchema), async (req, res) => {
    const postId = req.params.postid;
    const { data } = await Comment_serves_1.default.createComment(req.user, postId, req.body);
    (0, handler_Success_1.default)(res, data, 201, "comment created successfully");
})
    .get(auth_1.auth, (0, validation_1.validation)(validdation_1.listCommentsSchema), async (req, res) => {
    const postId = req.params.postid;
    const query = validdation_1.listCommentsSchema.query.parse(req.query);
    const { data } = await Comment_serves_1.default.listComments(req.user, postId, query);
    (0, handler_Success_1.default)(res, data);
});
exports.CommentRouter.route(exports.Commentroutes.one)
    .get(auth_1.auth, (0, validation_1.validation)(validdation_1.commentParamsSchema), async (req, res) => {
    const { data } = await Comment_serves_1.default.getComment(req.user, req.params.commentid);
    (0, handler_Success_1.default)(res, data);
})
    .patch(auth_1.auth, (0, validation_1.validation)(validdation_1.updateCommentSchema), async (req, res) => {
    const { data } = await Comment_serves_1.default.updateComment(req.user, req.params.commentid, req.body);
    (0, handler_Success_1.default)(res, data, 200, "comment updated successfully");
})
    .delete(auth_1.auth, (0, validation_1.validation)(validdation_1.commentParamsSchema), async (req, res) => {
    await Comment_serves_1.default.deleteComment(req.user, req.params.commentid);
    (0, handler_Success_1.default)(res, {}, 200, "comment deleted successfully");
});
//# sourceMappingURL=Comment.controller.js.map