import z from "zod";
export declare const MAX_COMMENT_LENGTH = 2000;
export declare const commentFields: {
    content: any;
    attachment: any;
    id: any;
};
export declare const createCommentSchema: {
    params: any;
    body: any;
};
export declare const listCommentsSchema: {
    params: any;
    query: any;
};
export declare const commentParamsSchema: {
    params: any;
};
export declare const updateCommentSchema: {
    params: any;
    body: any;
};
export type TCreateComment = z.infer<typeof createCommentSchema.body>;
export type TUpdateComment = z.infer<typeof updateCommentSchema.body>;
export type listCommentsData = z.infer<typeof listCommentsSchema.query>;
//# sourceMappingURL=validdation.d.ts.map