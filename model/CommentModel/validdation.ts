import z from "zod";
import { isObjectId } from "../../utils/validtion.ustels";

export const MAX_COMMENT_LENGTH = 2000

export const commentFields = {
    content: z.string().trim().min(1).max(MAX_COMMENT_LENGTH),
    attachment: z.string().trim().min(1),
    id: isObjectId()
}


export const createCommentSchema = {
    params: z.strictObject({
        postid: commentFields.id
    }),
    body: z.strictObject({
        content: commentFields.content.optional(),
        attachment: commentFields.attachment.optional(),
        // لو الكومنت رد على كومنت تاني
        commentId: commentFields.id.optional()
    })
}


export const listCommentsSchema = {
    params: z.strictObject({
        postid: commentFields.id
    }),
    query: z.strictObject({
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(10),
        // لو عايز تجيب ردود كومنت معين
        commentId: commentFields.id.optional()
    })
}


export const commentParamsSchema = {
    params: z.strictObject({
        commentid: commentFields.id
    })
}


export const updateCommentSchema = {
    params: z.strictObject({
        commentid: commentFields.id
    }),
    body: z.strictObject({
        content: commentFields.content.optional(),
        attachment: commentFields.attachment.optional()
    })
}


export type TCreateComment = z.infer<typeof createCommentSchema.body>
export type TUpdateComment = z.infer<typeof updateCommentSchema.body>
export type listCommentsData = z.infer<typeof listCommentsSchema.query>
