import { Router } from "express";
import { validation } from "../../middelware/validation";
import { commentParamsSchema, createCommentSchema, listCommentsSchema, updateCommentSchema } from "./validdation";
import { auth } from "../../middelware/auth";
import CommentServes from "./Comment.serves";
import { Huser } from "../usermodel/user.types";
import Success from "../../utils/handler.Success";




export const CommentRouter = Router()


export const Commentroutes = {
    base: "/comments",              // base
    onPost: "/post/:postid",        // post || get   (كل كومنتات بوست / إضافة كومنت)
    one: "/:commentid"              // get || patch || delete
}






CommentRouter.route(Commentroutes.onPost)
    .post(auth, validation(createCommentSchema), async (req, res) => {
        const postId = req.params.postid as string
        const { data } = await CommentServes.createComment(req.user as Huser, postId, req.body)
        Success(res, data, 201, "comment created successfully")
    })
    .get(auth, validation(listCommentsSchema), async (req, res) => {
        const postId = req.params.postid as string
        const query = listCommentsSchema.query.parse(req.query)
        const { data } = await CommentServes.listComments(req.user as Huser, postId, query)
        Success(res, data)
    })


CommentRouter.route(Commentroutes.one)
    .get(auth, validation(commentParamsSchema), async (req, res) => {
        const { data } = await CommentServes.getComment(req.user as Huser, req.params.commentid as string)
        Success(res, data)
    })
    .patch(auth, validation(updateCommentSchema), async (req, res) => {
        const { data } = await CommentServes.updateComment(req.user as Huser, req.params.commentid as string, req.body)
        Success(res, data, 200, "comment updated successfully")
    })
    .delete(auth, validation(commentParamsSchema), async (req, res) => {
        await CommentServes.deleteComment(req.user as Huser, req.params.commentid as string)
        Success(res, {}, 200, "comment deleted successfully")
    })
