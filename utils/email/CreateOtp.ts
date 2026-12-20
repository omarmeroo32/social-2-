import { randomInt } from "node:crypto";

export const random = (length: number): string => {
    if (!Number.isInteger(length) || length < 1 || length > 9) {
        throw new RangeError("OTP length must be between 1 and 9");
    }
    return randomInt(0, 10 ** length).toString().padStart(length, "0");
};
