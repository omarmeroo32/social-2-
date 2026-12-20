"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostRepo = void 0;
const base_repo_js_1 = require("./base.repo.js");
const Post_js_1 = require("../Db/model/Post.js");
class PostRepo extends base_repo_js_1.BseRepo {
    constructor() {
        super(Post_js_1.postModel);
    }
}
exports.PostRepo = PostRepo;
//# sourceMappingURL=Post.Repo.js.map