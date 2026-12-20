"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrindRepo = void 0;
const base_repo_js_1 = require("./base.repo.js");
const Frind_Requst_js_1 = require("../Db/model/Frind.Requst.js");
class FrindRepo extends base_repo_js_1.BseRepo {
    constructor() {
        super(Frind_Requst_js_1.FrindRequstModel);
    }
}
exports.FrindRepo = FrindRepo;
//# sourceMappingURL=FrindRequst.repo.js.map