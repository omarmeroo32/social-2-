import { listCommentsData, TCreateComment, TUpdateComment } from "./validdation";
import { Huser } from "../usermodel/user.types";
export declare class CommentServes {
    private CommentRepo;
    private PostRepo;
    private readonly populate;
    private findCommentOrFail;
    createComment(user: Huser, postId: string, data: TCreateComment): Promise<{
        data: {
            comment: any;
        };
    }>;
    listComments(user: Huser, postId: string, { page, limit, commentId }: listCommentsData): Promise<{
        data: {
            comments: any;
            pagination: {
                page: z.infer<any>;
                limit: z.infer<any>;
                total: any;
                pages: number;
            };
        };
    }>;
    getComment(user: Huser, commentId: string): Promise<{
        data: {
            comment: any;
        };
    }>;
    updateComment(user: Huser, commentId: string, data: TUpdateComment): Promise<{
        data: {
            comment: any;
        };
    }>;
    deleteComment(user: Huser, commentId: string): Promise<{
        data: {};
    }>;
}
declare const _default: CommentServes;
export default _default;
//# sourceMappingURL=Comment.serves.d.ts.map