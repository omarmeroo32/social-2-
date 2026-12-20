import { Router } from "express";
import { validation } from "../../middelware/validation";
import { createpostSchema, listPostsSchema, postParamsSchema, UpdatePost } from "./validdation";
import { auth } from "../../middelware/auth";
import PostServes from "./Post.serves";
import { Huser } from "../usermodel/user.types";
import Success from "../../utils/handler.Success";
import { StorageTyoeEnum, UploadeFaile } from "../../utils/multer/uploadesFile";




export const PostRouter = Router()


const uploadAttachments = UploadeFaile({ StorageType: StorageTyoeEnum.MEMORY }).array("attachments")

export const Postroutes = {
    base: "/posts",           //base
    postes: "/",              // post || get
    one: "/:postid"           // get || patch || delete
}








PostRouter.route(Postroutes.postes) // get post and add post 
    .post(auth, uploadAttachments, validation(createpostSchema), async (req, res) => {
        const files = (req.files ?? []) as Express.Multer.File[]

        const body = req.body
        const { data } = await PostServes.createPost(req.user as Huser, body, files)
        Success(res, data, 201, "post created successfully")
    })
    .get(auth, validation(listPostsSchema), async (req, res) => {
        const query = listPostsSchema.query.parse(req.query)
        // الافتراضي بوستات اليوزر اللي عامل login
        const { data } = await PostServes.listPage(req.user as Huser, {
            ...query,
            userId: query.userId ?? String((req.user as Huser)._id)
        })
        Success(res, data)
    })


PostRouter.route(Postroutes.one)
    .get(auth, validation(postParamsSchema), async (req, res) => {
        const { data } = await PostServes.getPost(req.user as Huser, req.params.postid as string)
        Success(res, data)
    })
    .patch(auth, uploadAttachments, validation(UpdatePost), async (req, res) => {
        const files = (req.files ?? []) as Express.Multer.File[]
        const { data } = await PostServes.updatePost(req.user as Huser, req.params.postid as string, req.body, files)
        Success(res, data, 200, "post updated successfully")
    })
    .delete(auth, validation(postParamsSchema), async (req, res) => {
        await PostServes.deletedPost(req.user as Huser, req.params.postid as string)
        Success(res, {}, 200, "post deleted successfully")
    })
