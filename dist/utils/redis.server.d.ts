import type { Types } from "mongoose";
type Identifier = string | Types.ObjectId;
export declare const prifex: (id: Identifier) => string;
export declare const confirmEmailOtp: (id: Identifier) => string;
export declare const resendKey: (id: Identifier) => string;
export declare const attpmt: (id: Identifier) => string;
export declare const blockCountKey: (id: Identifier) => string;
export declare const blockKey: (id: Identifier) => string;
export declare const SessionidKey: (id: Identifier, jti: string) => string;
export {};
//# sourceMappingURL=redis.server.d.ts.map