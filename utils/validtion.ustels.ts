import { Types } from "mongoose";
import { z } from "zod";

export const isObjectId = () => z.string().refine(
    (value) => Types.ObjectId.isValid(value),
    "invalid object id"
);

export const isObject = isObjectId;
