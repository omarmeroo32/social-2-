import type { RequestHandler } from "express";

type Parsable = { parse(value: unknown): unknown };
type ValidationSchemas = Partial<Record<"body" | "params" | "query", Parsable>>;

export const validation = (schemas: ValidationSchemas): RequestHandler => (req, _res, next) => {
    if (schemas.params) req.params = schemas.params.parse(req.params) as typeof req.params;
    if (schemas.query) schemas.query.parse(req.query);
    if (schemas.body) req.body = schemas.body.parse(req.body);
    next();
};
