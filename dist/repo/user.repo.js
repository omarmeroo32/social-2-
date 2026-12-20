"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepo = void 0;
const base_repo_js_1 = require("./base.repo.js");
const user_js_1 = require("../Db/model/user.js");
class UserRepo extends base_repo_js_1.BseRepo {
    constructor() {
        super(user_js_1.userModel);
    }
}
exports.UserRepo = UserRepo;
//# sourceMappingURL=user.repo.js.map