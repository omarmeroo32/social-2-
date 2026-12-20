import { Types } from "mongoose";
import { z } from "zod";

export const isObject = () => z.string().refine(
    (value) => Types.ObjectId.isValid(value),
    "invalid object id"
);
