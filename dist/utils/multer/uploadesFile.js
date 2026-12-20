"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadeFaile = exports.StorageTyoeEnum = void 0;
const multer_1 = __importDefault(require("multer"));
var StorageTyoeEnum;
(function (StorageTyoeEnum) {
    StorageTyoeEnum["MEMORY"] = "memory";
    StorageTyoeEnum["DISK"] = "disk";
})(StorageTyoeEnum || (exports.StorageTyoeEnum = StorageTyoeEnum = {}));
const UploadeFaile = ({ StorageType = StorageTyoeEnum.MEMORY, dest, maxFileSize = 10 * 1024 * 1024 } = {}) => {
    const storage = StorageType === StorageTyoeEnum.DISK
        ? multer_1.default.diskStorage({ destination: dest ?? "uploads" })
        : multer_1.default.memoryStorage();
    return (0, multer_1.default)({
        storage,
        limits: { fileSize: maxFileSize }
    });
};
exports.UploadeFaile = UploadeFaile;
//# sourceMappingURL=uploadesFile.js.map