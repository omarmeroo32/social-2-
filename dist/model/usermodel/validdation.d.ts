import { z } from "zod";
export declare const validationUser: {
    body: any;
};
export type TSghinUp = z.infer<typeof validationUser.body>;
export declare const forgitPassword: {
    body: any;
};
export type Tpasswerd = z.infer<typeof forgitPassword.body>;
export declare const validationUserLogin: {
    body: any;
};
export declare const RequstFrindsSchema: {
    body: any;
};
export type TSendRequstData = z.infer<typeof RequstFrindsSchema.body>;
export type TLogin = z.infer<typeof validationUserLogin.body>;
//# sourceMappingURL=validdation.d.ts.map