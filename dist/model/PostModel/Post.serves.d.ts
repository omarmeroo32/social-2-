import { QueryOptions } from "mongoose";
import { IPost } from "./Post.Types";
import { listPostsData, reactPostData, TCreatePost, UpdatePost } from "./validdation";
import { Huser } from "../usermodel/user.types";
export declare class PostServes {
    private userRepo;
    private FirndRepo;
    private PostRepo;
    private CommentRepo;
    private readonly populate;
    private finsOnePost;
    findVisiblePost(user: Huser, postId: string, options?: QueryOptions<IPost>): Promise<any>;
    private getFriendIds;
    private visibilityFilter;
    uploadAttachments(user: Huser, files: Express.Multer.File[]): Promise<string[]>;
    validattags(user: Huser, tages: string[]): Promise<any[]>;
    createPost(user: Huser, data: TCreatePost, files?: Express.Multer.File[]): Promise<{
        data: {
            post: any;
        };
    }>;
    listPage(user: Huser, { page, limit, userId }: listPostsData): Promise<{
        data: {
            posts: any;
            pagination: {
                page: z.infer<any>;
                limit: z.infer<any>;
                total: any;
                pages: number;
            };
        };
    }>;
    getPost(user: Huser, postId: string): Promise<{
        data: {
            post: any;
        };
    }>;
    updatePost(user: Huser, postId: string, data: UpdatePost, file: Express.Multer.File[]): Promise<{
        data: {
            post: any;
        };
    }>;
    deletedPost(user: Huser, postId: string): Promise<{
        data: {};
    }>;
    react(user: Huser, postId: string, { reaction }: reactPostData): Promise<{
        data: {
            reaction: any;
            reactionsCount: any;
            summary: Partial<Record<"angry" | "haha" | "like" | "love" | "sad" | "wow", number>>;
        };
    }>;
    private reactionSammry;
    ReactPipline(user: Huser, postId: string, { reaction }: reactPostData): Promise<{
        data: {
            reaction: any;
            reactionsCount: any;
            summary: Partial<Record<"angry" | "haha" | "like" | "love" | "sad" | "wow", number>>;
        };
    }>;
}
declare const _default: PostServes;
export default _default;
//# sourceMappingURL=Post.serves.d.ts.map