"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.random = void 0;
const node_crypto_1 = require("node:crypto");
const random = (length) => {
    if (!Number.isInteger(length) || length < 1 || length > 9) {
        throw new RangeError("OTP length must be between 1 and 9");
    }
    return (0, node_crypto_1.randomInt)(0, 10 ** length).toString().padStart(length, "0");
};
exports.random = random;
//# sourceMappingURL=CreateOtp.js.map