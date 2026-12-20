export interface IError extends Error {
    statusCode: number
}

export class AppError extends Error {
    constructor(msg: string, public readonly statusCode: number, details?: unknown) {
        super(msg);
        this.name = new.target.name;
        if (details !== undefined) {
            this.cause = details;
        }
    }
}



export class NotFoundExption extends AppError {
    constructor(msg: string = "not found", details?: unknown) {
        super(msg, 404, details)
    }
}

export class BadRequstExption extends AppError {
    constructor(msg: string = "badrequsr", details?: unknown) {
        super(msg, 400, details)
    }
}

export class ExistExption extends AppError {
    constructor(msg: string = "exist!", details?: unknown) {
        super(msg, 400, details)
    }
}



export class ForbiddenExption extends AppError {
    constructor(msg: string = "forbidden", details?: unknown) {
        super(msg, 403, details)
    }
}



export class UnathorizedException extends AppError {
    constructor(msg: string = "unathorized", details?: unknown) {
        super(msg, 401, details)
    }
}