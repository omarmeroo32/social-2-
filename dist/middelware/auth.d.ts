import type { RequestHandler } from "express";
import type { Huser, EnumRole } from "../model/usermodel/user.types.js";
declare global {
    namespace Express {
        interface Request {
            user?: Huser;
            jti?: string;
        }
    }
}
export declare const auth: RequestHandler;
export declare const authonticate: (roles: EnumRole[]) => RequestHandler;
//# sourceMappingURL=auth.d.ts.map