"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentRepo = void 0;
const base_repo_js_1 = require("./base.repo.js");
const Comment_js_1 = require("../Db/model/Comment.js");
class CommentRepo extends base_repo_js_1.BseRepo {
    constructor() {
        super(Comment_js_1.commentModel);
    }
}
exports.CommentRepo = CommentRepo;
//# sourceMappingURL=Comment.Repo.js.map