"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_js_1 = require("./config.js");
const chalk_1 = __importDefault(require("chalk"));
const erorHandler_js_1 = require("./utils/erorHandler.js");
const Mongoose_conected_js_1 = require("./Db/Mongoose.conected.js");
const Redis_connect_js_1 = require("./Db/Redis.connect.js");
const user_controler_js_1 = require("./model/usermodel/user.controler.js");
const Post_controller_js_1 = require("./model/PostModel/Post.controller.js");
const Comment_controller_js_1 = require("./model/CommentModel/Comment.controller.js");
const express_2 = require("graphql-http/lib/use/express");
const zod_1 = require("zod");
const Schema_Gql_js_1 = require("./Graph.Ql/Schema.Gql.js");
const app = (0, express_1.default)();
app.use((req, res, next) => {
    console.log("request:", req.method, req.url);
    next();
});
app.use(express_1.default.json());
app.use(user_controler_js_1.routes.base, user_controler_js_1.router);
app.use(Post_controller_js_1.Postroutes.base, Post_controller_js_1.PostRouter);
app.use(Comment_controller_js_1.Commentroutes.base, Comment_controller_js_1.CommentRouter);
app.all("/graphql", (0, express_2.createHandler)({
    schema: Schema_Gql_js_1.schema
}));
const errHandler = (err, _req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }
    const statusCode = err instanceof erorHandler_js_1.AppError ? err.statusCode : err instanceof zod_1.ZodError ? 400 : 500;
    const message = err instanceof Error ? err.message : "internal server error";
    res.status(statusCode).json({ message, statusCode });
};
app.use(errHandler);
const start = async () => {
    await (0, Mongoose_conected_js_1.tryconnection)();
    await (0, Redis_connect_js_1.connectRedis)();
    app.listen(config_js_1.port, () => {
        console.log(chalk_1.default.green(`listening on ${config_js_1.port}`));
    });
};
start().catch((error) => {
    console.error("failed to start server:", error);
    process.exitCode = 1;
});
//# sourceMappingURL=index.js.map