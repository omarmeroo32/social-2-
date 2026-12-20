import z from "zod";
export declare const MAX_POST_ATTACHMENTS = 5;
export declare const postFields: {
    content: any;
    availability: any;
    allowComments: any;
    tags: any;
    removeAttachments: any;
    reaction: any;
    id: any;
};
export declare const createpostSchema: {
    body: any;
};
export declare const listPostsSchema: {
    query: any;
};
export declare const postParamsSchema: {
    params: any;
};
export declare const UpdatePost: {
    params: any;
    body: any;
};
export type UpdatePost = z.infer<typeof UpdatePost.body>;
export type listPostsData = z.infer<typeof listPostsSchema.query>;
export type TCreatePost = z.infer<typeof createpostSchema.body>;
export declare const reactPostSchema: {
    params: any;
    body: any;
};
export type reactPostData = z.infer<typeof reactPostSchema.body>;
//# sourceMappingURL=validdation.d.ts.map