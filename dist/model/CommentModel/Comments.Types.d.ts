import { HydratedDocument, Types } from "mongoose";
import { IReaction } from "../PostModel/Post.Types";
export interface IComment {
    content?: string;
    attachment?: string;
    postId: Types.ObjectId;
    commentId?: Types.ObjectId;
    createdBy: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    DeletedBy?: Types.ObjectId;
    Tags?: Types.ObjectId[];
    reaction: IReaction[];
    deletedAt?: Date;
}
export type HComment = HydratedDocument<IComment>;
//# sourceMappingURL=Comments.Types.d.ts.map