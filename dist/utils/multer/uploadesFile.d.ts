export declare enum StorageTyoeEnum {
    MEMORY = "memory",
    DISK = "disk"
}
interface UploadOptions {
    StorageType?: StorageTyoeEnum;
    dest?: string;
    maxFileSize?: number;
}
export declare const UploadeFaile: ({ StorageType, dest, maxFileSize }?: UploadOptions) => any;
export {};
//# sourceMappingURL=uploadesFile.d.ts.map