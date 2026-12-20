import type { Types } from "mongoose";
import type { ReactionEnum } from "../model/PostModel/Post.Types.js";

export const toggelaReaction = (userId: Types.ObjectId, reaction: ReactionEnum) => [{
    $set: {
        Reaction: {
            $let: {
                vars: {
                    existing: {
                        $filter: {
                            input: "$Reaction",
                            as: "item",
                            cond: { $eq: ["$$item.userid", userId] }
                        }
                    }
                },
                in: {
                    $cond: [
                        { $gt: [{ $size: "$$existing" }, 0] },
                        {
                            $cond: [
                                { $eq: [{ $arrayElemAt: ["$$existing.type", 0] }, reaction] },
                                {
                                    $filter: {
                                        input: "$Reaction",
                                        as: "item",
                                        cond: { $ne: ["$$item.userid", userId] }
                                    }
                                },
                                {
                                    $map: {
                                        input: "$Reaction",
                                        as: "item",
                                        in: {
                                            $cond: [
                                                { $eq: ["$$item.userid", userId] },
                                                { $mergeObjects: ["$$item", { type: reaction }] },
                                                "$$item"
                                            ]
                                        }
                                    }
                                }
                            ]
                        },
                        { $concatArrays: ["$Reaction", [{ userid: userId, type: reaction }]] }
                    ]
                }
            }
        }
    }
}];
