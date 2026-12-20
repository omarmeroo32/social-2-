import { HydratedDocument, Types } from "mongoose";
export declare enum EnumGender {
    male = 0,
    famale = 1
}
export declare enum Enumprovaid {
    system = 0,
    Google = 1,
    other = 2
}
export declare enum EnumRole {
    user = 0,
    admin = 1,
    superAdmin = 2
}
export interface IUser {
    firstname: string;
    LastName: string;
    age: Number;
    bio: String;
    username?: string;
    email: string;
    Gander: EnumGender;
    provaid: Enumprovaid;
    phone: string;
    role: EnumRole;
    confiarmAt: Date;
    blocedAt: Date;
    passwerd?: string;
    deletedAt: Date;
    profileImage?: string;
    isVerified: Date;
}
export type Huser = HydratedDocument<IUser>;
export declare enum RequstFrindEnum {
    panding = 0,
    accepted = 1,
    rejected = 2
}
export interface IRequstFrind {
    to: Types.ObjectId;
    from: Types.ObjectId;
    status: RequstFrindEnum;
}
export type HRequstFrind = HydratedDocument<IRequstFrind>;
//# sourceMappingURL=user.types.d.ts.map