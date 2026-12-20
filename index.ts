import express, { type ErrorRequestHandler, type NextFunction, type Request, type Response } from "express"
import { port } from "./config.js"
import chalk from "chalk";
import { AppError } from "./utils/erorHandler.js";
import { tryconnection } from "./Db/Mongoose.conected.js";
import { connectRedis } from "./Db/Redis.connect.js";
import { router, routes } from "./model/usermodel/user.controler.js";
import { PostRouter, Postroutes } from "./model/PostModel/Post.controller.js";
import { CommentRouter, Commentroutes } from "./model/CommentModel/Comment.controller.js";
import { createHandler } from "graphql-http/lib/use/express";
import { ZodError } from "zod";
import { schema } from "./Graph.Ql/Schema.Gql.js";
const app = express()

app.use((req, res, next) => {
    console.log("request:", req.method, req.url)
    next()
})

app.use(express.json())
app.use(routes.base, router)
app.use(Postroutes.base, PostRouter)
app.use(Commentroutes.base, CommentRouter)




app.all("/graphql", createHandler({
    schema
}))



const errHandler: ErrorRequestHandler = (err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
        return next(err)
    }
    const statusCode = err instanceof AppError ? err.statusCode : err instanceof ZodError ? 400 : 500;
    const message = err instanceof Error ? err.message : "internal server error";
    res.status(statusCode).json({ message, statusCode })
}
app.use(errHandler)

const start = async () => {
    await tryconnection();
    await connectRedis();
    app.listen(port, () => {
        console.log(chalk.green(`listening on ${port}`));
    });
};

start().catch((error: unknown) => {
    console.error("failed to start server:", error);
    process.exitCode = 1;
});