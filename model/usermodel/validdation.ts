import { z } from "zod";
import { EnumGender, Enumprovaid, EnumRole } from "./user.types.js";
import { isObject } from "../../utils/validation/validation.utils.js";

export const validationUser = {
    body: z.object({
        firstname: z.string().min(1),
        LastName: z.string().min(1),
        phone: z.string(),
        username: z.string().min(1),
        role: z.enum(EnumRole),
        Gander: z.enum(EnumGender),
        passwerd: z.coerce.string(),
        provaid: z.enum(Enumprovaid),
        email: z.email().min(1),
        age: z.coerce.number().min(0),
        otp: z.string().length(6).regex(/^\d{6}$/, "otp must be 6 digits")
    })
}

export type TSghinUp = z.infer<typeof validationUser.body>


export const forgitPassword = {
    body: z.object({
        email: z.string(),
        passwerd: z.string(),
        otp: z.string()
    })
}

export type Tpasswerd = z.infer<typeof forgitPassword.body>


export const validationUserLogin = {
    body: z.object({
        passwerd: z.coerce.string().min(1),
        idntfair: z.string()
    })
}

export const RequstFrindsSchema = {
    body: z.strictObject({
        to: isObject()
    })
}

export type TSendRequstData = z.infer<typeof RequstFrindsSchema.body>


export type TLogin = z.infer<typeof validationUserLogin.body>