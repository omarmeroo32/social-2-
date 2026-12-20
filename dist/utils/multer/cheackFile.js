"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkFile = void 0;
const erorHandler_js_1 = require("../erorHandler.js");
const checkFile = (_storageType) => (req, _res, next) => {
    if (!req.file) {
        return next(new erorHandler_js_1.BadRequstExption("file is required"));
    }
    next();
};
exports.checkFile = checkFile;
//# sourceMappingURL=cheackFile.js.map