import type { Types } from "mongoose";

type Identifier = string | Types.ObjectId;
const idString = (id: Identifier) => id.toString();
const PREFIX = "social";

export const prifex = (id: Identifier) => `${PREFIX}:${idString(id)}:`;
export const confirmEmailOtp = (id: Identifier) => `${prifex(id)}email-otp`;
export const resendKey = (id: Identifier) => `${prifex(id)}resend`;
export const attpmt = (id: Identifier) => `${prifex(id)}attempts`;
export const blockCountKey = (id: Identifier) => `${prifex(id)}block-count`;
export const blockKey = (id: Identifier) => `${prifex(id)}blocked`;
export const SessionidKey = (id: Identifier, jti: string) => `${prifex(id)}session:${jti}`;
