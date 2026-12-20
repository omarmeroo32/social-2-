import { HydratedDocument, Types } from "mongoose"

export enum EnumGender {
    male,
    famale
}

export enum Enumprovaid {
    system,
    Google,
    other
}
export enum EnumRole {
    user,
    admin,
    superAdmin
}


export interface IUser {
    firstname: string
    LastName: string
    age: Number,
    bio: String,
    username?: string
    email: string,
    Gander: EnumGender,
    provaid: Enumprovaid,
    phone: string,
    role: EnumRole,
    confiarmAt: Date,
    // otp: otpSchema,
    blocedAt: Date,
    passwerd?: string,
    deletedAt: Date,
    profileImage?: string
    isVerified: Date
}



export type Huser = HydratedDocument<IUser>




export enum RequstFrindEnum {
    panding,
    accepted,
    rejected
}

export interface IRequstFrind {
    to: Types.ObjectId,
    from: Types.ObjectId,
    status: RequstFrindEnum
}

export type HRequstFrind = HydratedDocument<IRequstFrind>
