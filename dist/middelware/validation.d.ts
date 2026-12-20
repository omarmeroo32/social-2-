import type { RequestHandler } from "express";
type Parsable = {
    parse(value: unknown): unknown;
};
type ValidationSchemas = Partial<Record<"body" | "params" | "query", Parsable>>;
export declare const validation: (schemas: ValidationSchemas) => RequestHandler;
export {};
//# sourceMappingURL=validation.d.ts.map