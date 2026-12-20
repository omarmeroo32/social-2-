import type { Request, RequestHandler } from "express";
import jwt, { JsonWebTokenError, type JwtPayload } from "jsonwebtoken";
import { Types } from "mongoose";
import { ACCESS } from "../config.js";
import { userModel } from "../Db/model/user.js";
import { clients } from "../Db/Redis.connect.js";
import { SessionidKey } from "../utils/redis.server.js";
import { UnathorizedException, ForbiddenExption } from "../utils/erorHandler.js";
import type { Huser, EnumRole } from "../model/usermodel/user.types.js";

declare global {
    namespace Express {
        interface Request {
            user?: Huser;
            jti?: string;
        }
    }
}

const getBearerToken = (req: Request): string => {
    const authorization = req.headers.authorization;
    if (!authorization?.startsWith("Bearer ")) {
        throw new UnathorizedException("missing bearer token");
    }
    return authorization.slice(7);
};

export const auth: RequestHandler = async (req, _res, next) => {
    let payload: JwtPayload;
    try {
        payload = jwt.verify(getBearerToken(req), ACCESS) as JwtPayload;
    } catch (error) {
        return next(error instanceof JsonWebTokenError
            ? new UnathorizedException("invalid or expired token")
            : error);
    }

    if (typeof payload._id !== "string" || typeof payload.jti !== "string" || !Types.ObjectId.isValid(payload._id)) {
        return next(new UnathorizedException("invalid token"));
    }

    const session = await clients.get(SessionidKey(payload._id, payload.jti));
    if (session !== "active") {
        return next(new UnathorizedException("session expired"));
    }
    const user = await userModel.findById(payload._id);
    if (!user || user.deletedAt) {
        return next(new UnathorizedException("user not found"));
    }
    req.user = user;
    req.jti = payload.jti;
    next();
};

export const authonticate = (roles: EnumRole[]): RequestHandler => (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return next(new ForbiddenExption());
    }
    next();
};
