"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Success;
function Success(res, data, statusCode = 200, message = "success") {
    return res.status(statusCode).json({ message, data });
}
//# sourceMappingURL=handler.Success.js.map