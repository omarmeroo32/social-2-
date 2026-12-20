"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequstFrindsSchema = exports.validationUserLogin = exports.forgitPassword = exports.validationUser = void 0;
const zod_1 = require("zod");
const user_types_js_1 = require("./user.types.js");
const validation_utils_js_1 = require("../../utils/validation/validation.utils.js");
exports.validationUser = {
    body: zod_1.z.object({
        firstname: zod_1.z.string().min(1),
        LastName: zod_1.z.string().min(1),
        phone: zod_1.z.string(),
        username: zod_1.z.string().min(1),
        role: zod_1.z.enum(user_types_js_1.EnumRole),
        Gander: zod_1.z.enum(user_types_js_1.EnumGender),
        passwerd: zod_1.z.coerce.string(),
        provaid: zod_1.z.enum(user_types_js_1.Enumprovaid),
        email: zod_1.z.email().min(1),
        age: zod_1.z.coerce.number().min(0),
        otp: zod_1.z.string().length(6).regex(/^\d{6}$/, "otp must be 6 digits")
    })
};
exports.forgitPassword = {
    body: zod_1.z.object({
        email: zod_1.z.string(),
        passwerd: zod_1.z.string(),
        otp: zod_1.z.string()
    })
};
exports.validationUserLogin = {
    body: zod_1.z.object({
        passwerd: zod_1.z.coerce.string().min(1),
        idntfair: zod_1.z.string()
    })
};
exports.RequstFrindsSchema = {
    body: zod_1.z.strictObject({
        to: (0, validation_utils_js_1.isObject)()
    })
};
//# sourceMappingURL=validdation.js.map