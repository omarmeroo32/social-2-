"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggelaReaction = void 0;
const toggelaReaction = (userId, reaction) => [{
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
exports.toggelaReaction = toggelaReaction;
//# sourceMappingURL=reaction.utils.js.map