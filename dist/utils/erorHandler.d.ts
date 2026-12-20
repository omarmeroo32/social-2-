export interface IError extends Error {
    statusCode: number;
}
export declare class AppError extends Error {
    readonly statusCode: number;
    constructor(msg: string, statusCode: number, details?: unknown);
}
export declare class NotFoundExption extends AppError {
    constructor(msg?: string, details?: unknown);
}
export declare class BadRequstExption extends AppError {
    constructor(msg?: string, details?: unknown);
}
export declare class ExistExption extends AppError {
    constructor(msg?: string, details?: unknown);
}
export declare class ForbiddenExption extends AppError {
    constructor(msg?: string, details?: unknown);
}
export declare class UnathorizedException extends AppError {
    constructor(msg?: string, details?: unknown);
}
//# sourceMappingURL=erorHandler.d.ts.map