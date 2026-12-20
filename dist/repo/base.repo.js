"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BseRepo = void 0;
class BseRepo {
    model;
    constructor(model) {
        this.model = model;
    }
    async find(filter, options) {
        const res = await this.model.find(filter, "", options);
        return res;
    }
    async findOne(filter, options = {}) {
        return await this.model.findOne(filter, "", options);
    }
    async create(data) {
        return await this.model.create(data);
    }
    async countDocuments(filter) {
        return await this.model.countDocuments(filter);
    }
    async updateMany(filter, update) {
        return await this.model.updateMany(filter, update);
    }
    async findOneAndUpdate(filter, update, options = { returnDocument: "after" }) {
        return await this.model.findOneAndUpdate(filter, update, options);
    }
}
exports.BseRepo = BseRepo;
//# sourceMappingURL=base.repo.js.map