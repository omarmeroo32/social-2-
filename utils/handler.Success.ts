import type { Response } from "express";

export default function Success<T>(
    res: Response,
    data?: T,
    statusCode = 200,
    message = "success"
) {
    return res.status(statusCode).json({ message, data });
}
