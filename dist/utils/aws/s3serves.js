"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = require("node:path");
const node_crypto_1 = require("node:crypto");
const client_s3_1 = require("@aws-sdk/client-s3");
const config_js_1 = require("../../config.js");
const client = new client_s3_1.S3Client({
    region: "auto",
    endpoint: config_js_1.END,
    credentials: {
        accessKeyId: config_js_1.ACCESSR2,
        secretAccessKey: config_js_1.SECRETKEY
    }
});
const uploadFile = async (path, file) => {
    if (!config_js_1.BUket || !config_js_1.PAPLIC) {
        throw new Error("BUCET_NAME and PAUBLIC_URL must be configured for file uploads");
    }
    const key = `${path}/${(0, node_crypto_1.randomUUID)()}-${(0, node_path_1.basename)(file.originalname)}`;
    await client.send(new client_s3_1.PutObjectCommand({
        Bucket: config_js_1.BUket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype
    }));
    return `${config_js_1.PAPLIC.replace(/\/$/, "")}/${key.split("/").map(encodeURIComponent).join("/")}`;
};
const s3serves = {
    uploadFile: ({ path, file }) => uploadFile(path, file),
    UploadFiles: ({ path, files }) => Promise.all(files.map((file) => uploadFile(path, file)))
};
exports.default = s3serves;
//# sourceMappingURL=s3serves.js.map