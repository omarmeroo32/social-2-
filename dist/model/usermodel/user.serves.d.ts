import type { TLogin, Tpasswerd, TSghinUp } from "./validdation.js";
import { Types } from "mongoose";
import { Huser, RequstFrindEnum } from "./user.types.js";
export declare class userServes {
    private userRepo;
    private FirndRepo;
    SignUp(data: TSghinUp): Promise<{
        userinit: any;
    }>;
    confirmEmail(email: string, otp: string): Promise<void>;
    resetPassword(email: string): Promise<{
        data: {};
    }>;
    confirmPassword(data: Tpasswerd): Promise<{
        data: z.infer<any>;
    }>;
    reserndOtp(email: string): Promise<{
        data: {};
    }>;
    LogIn({ idntfair, passwerd }: TLogin): Promise<{
        data: {
            accesstoken: any;
            refreshtoken: any;
        };
    }>;
    sendFrindRequst(to: Types.ObjectId, from: Types.ObjectId): Promise<{
        data: {
            frindRequst: any;
        };
    }>;
    SendFriendResponse(userId: Types.ObjectId, frindReq: Types.ObjectId, status: RequstFrindEnum.accepted | RequstFrindEnum.rejected): Promise<{
        data: {
            FrindRequst: any;
        };
    }>;
    listFrindRequst(userid: Types.ObjectId): Promise<{
        data: {
            frind: any;
        };
    }>;
    updateProfailImage(user: Huser, file: Express.Multer.File): Promise<{
        data: {
            profileImage: any;
        };
    }>;
}
export declare const Userserves: userServes;
//# sourceMappingURL=user.serves.d.ts.map