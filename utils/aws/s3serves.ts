import { basename } from "node:path";
import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ACCESSR2, BUket, END, PAPLIC, SECRETKEY } from "../../config.js";

const client = new S3Client({
    region: "auto",
    endpoint: END,
    credentials: {
        accessKeyId: ACCESSR2,
        secretAccessKey: SECRETKEY
    }
});

const uploadFile = async (path: string, file: Express.Multer.File): Promise<string> => {
    if (!BUket || !PAPLIC) {
        throw new Error("BUCET_NAME and PAUBLIC_URL must be configured for file uploads");
    }
    const key = `${path}/${randomUUID()}-${basename(file.originalname)}`;
    await client.send(new PutObjectCommand({
        Bucket: BUket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype
    }));
    return `${PAPLIC.replace(/\/$/, "")}/${key.split("/").map(encodeURIComponent).join("/")}`;
};

const s3serves = {
    uploadFile: ({ path, file }: { path: string; file: Express.Multer.File }) => uploadFile(path, file),
    UploadFiles: ({ path, files }: { path: string; files: Express.Multer.File[] }) =>
        Promise.all(files.map((file) => uploadFile(path, file)))
};

export default s3serves;
