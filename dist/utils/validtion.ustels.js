"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isObject = exports.isObjectId = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = require("zod");
const isObjectId = () => zod_1.z.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), "invalid object id");
exports.isObjectId = isObjectId;
exports.isObject = exports.isObjectId;
//# sourceMappingURL=validtion.ustels.js.map