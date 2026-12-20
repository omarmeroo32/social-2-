import multer from "multer";

export enum StorageTyoeEnum {
    MEMORY = "memory",
    DISK = "disk"
}

interface UploadOptions {
    StorageType?: StorageTyoeEnum;
    dest?: string;
    maxFileSize?: number;
}

export const UploadeFaile = ({ StorageType = StorageTyoeEnum.MEMORY, dest, maxFileSize = 10 * 1024 * 1024 }: UploadOptions = {}) => {
    const storage = StorageType === StorageTyoeEnum.DISK
        ? multer.diskStorage({ destination: dest ?? "uploads" })
        : multer.memoryStorage();

    return multer({
        storage,
        limits: { fileSize: maxFileSize }
    });
};
