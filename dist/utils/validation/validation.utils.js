"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isObject = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = require("zod");
const isObject = () => zod_1.z.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), "invalid object id");
exports.isObject = isObject;
//# sourceMappingURL=validation.utils.js.map