"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decryption = exports.encryption = void 0;
const node_crypto_1 = __importDefault(require("node:crypto"));
const config_1 = require("../../config");
let securitkay = Buffer.from(config_1.Buffers);
const encryption = (data) => {
    const iv = node_crypto_1.default.randomBytes(16);
    const cipher = node_crypto_1.default.createCipheriv("aes-256-cbc", securitkay, iv);
    let ciphertext = cipher.update(data, "utf8", "hex");
    ciphertext += cipher.final("hex");
    return `${iv.toString("hex")}:${ciphertext}`;
};
exports.encryption = encryption;
const decryption = (encryptedValue) => {
    const [iv, ciphertext] = encryptedValue.split(":");
    if (!iv || !ciphertext) {
        throw new Error("in-valid");
    }
    const binry = Buffer.from(iv, "hex");
    const decipher = node_crypto_1.default.createDecipheriv("aes-256-cbc", securitkay, binry);
    let textplan = decipher.update(ciphertext, "hex", "utf8");
    textplan += decipher.final("utf8");
    return textplan;
};
exports.decryption = decryption;
//# sourceMappingURL=encryption.js.map