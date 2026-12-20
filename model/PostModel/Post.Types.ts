import type { HydratedDocument, Types } from "mongoose";

export enum PostAvailabilityEnum {
    public,
    friends,
    onlyme
}

export enum ReactionEnum {
    like,
    love,
    haha,
    wow,
    sad,
    angry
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
