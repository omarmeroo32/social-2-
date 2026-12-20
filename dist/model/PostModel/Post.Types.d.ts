import type { HydratedDocument, Types } from "mongoose";
export declare enum PostAvailabilityEnum {
    public = 0,
    friends = 1,
    onlyme = 2
}
export declare enum ReactionEnum {
    like = 0,
    love = 1,
    haha = 2,
    wow = 3,
    sad = 4,
    angry = 5
}
export interface IReaction {
    userid: Types.ObjectId;
    type: ReactionEnum;
}
export interface IPost {
    content?: string;
    attachments: string[];
    availability: PostAvailabilityEnum;
    allowComments: boolean;
    createdBy: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    DeletedBy?: Types.ObjectId;
    deletedAt?: Date;
    tags: Types.ObjectId[];
    Reaction: IReaction[];
}
export type HPost = HydratedDocument<IPost>;
//# sourceMappingURL=Post.Types.d.ts.map