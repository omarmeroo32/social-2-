"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.authonticate = exports.auth = void 0;
const jsonwebtoken_1 = __importStar(require("jsonwebtoken"));
const mongoose_1 = require("mongoose");
const config_js_1 = require("../config.js");
const user_js_1 = require("../Db/model/user.js");
const Redis_connect_js_1 = require("../Db/Redis.connect.js");
const redis_server_js_1 = require("../utils/redis.server.js");
const erorHandler_js_1 = require("../utils/erorHandler.js");
const getBearerToken = (req) => {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith("Bearer ")) {
        throw new erorHandler_js_1.UnathorizedException("missing bearer token");
    }
    return authorization.slice(7);
};
const auth = async (req, _res, next) => {
    let payload;
    try {
        payload = jsonwebtoken_1.default.verify(getBearerToken(req), config_js_1.ACCESS);
    }
    catch (error) {
        return next(error instanceof jsonwebtoken_1.JsonWebTokenError
            ? new erorHandler_js_1.UnathorizedException("invalid or expired token")
            : error);
    }
    if (typeof payload._id !== "string" || typeof payload.jti !== "string" || !mongoose_1.Types.ObjectId.isValid(payload._id)) {
        return next(new erorHandler_js_1.UnathorizedException("invalid token"));
    }
    const session = await Redis_connect_js_1.clients.get((0, redis_server_js_1.SessionidKey)(payload._id, payload.jti));
    if (session !== "active") {
        return next(new erorHandler_js_1.UnathorizedException("session expired"));
    }
    const user = await user_js_1.userModel.findById(payload._id);
    if (!user || user.deletedAt) {
        return next(new erorHandler_js_1.UnathorizedException("user not found"));
    }
    req.user = user;
    req.jti = payload.jti;
    next();
};
exports.auth = auth;
const authonticate = (roles) => (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return next(new erorHandler_js_1.ForbiddenExption());
    }
    next();
};
exports.authonticate = authonticate;
//# sourceMappingURL=auth.js.map