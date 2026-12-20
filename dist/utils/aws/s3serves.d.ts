declare const s3serves: {
    uploadFile: ({ path, file }: {
        path: string;
        file: Express.Multer.File;
    }) => Promise<string>;
    UploadFiles: ({ path, files }: {
        path: string;
        files: Express.Multer.File[];
    }) => Promise<string[]>;
};
export default s3serves;
//# sourceMappingURL=s3serves.d.ts.map