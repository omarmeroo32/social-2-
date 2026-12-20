"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const validation = (schemas) => (req, _res, next) => {
    if (schemas.params)
        req.params = schemas.params.parse(req.params);
    if (schemas.query)
        schemas.query.parse(req.query);
    if (schemas.body)
        req.body = schemas.body.parse(req.body);
    next();
};
exports.validation = validation;
//# sourceMappingURL=validation.js.map