import type { RequestHandler } from "express";
import { BadRequstExption } from "../erorHandler.js";
import type { StorageTyoeEnum } from "./uploadesFile.js";

export const checkFile = (_storageType: StorageTyoeEnum): RequestHandler => (req, _res, next) => {
    if (!req.file) {
        return next(new BadRequstExption("file is required"));
    }
    next();
};
