import z from "zod";
import { PostAvailabilityEnum, ReactionEnum } from "./Post.Types";
import { isObjectId } from "../../utils/validtion.ustels";

export const MAX_POST_ATTACHMENTS = 5
const toArray = (value: unknown) => value === undefined || Array.isArray(value) ? value : [value]


export const postFields = {
    content: z.string().trim().min(1).max(5000),
    // multipart sends numbers as strings
    availability: z.coerce.number().pipe(z.enum(PostAvailabilityEnum)),
    allowComments: z.union([z.boolean(), z.stringbool()]),
    tags: z.preprocess(toArray, z.array(isObjectId()).max(20)),
    removeAttachments: z.preprocess(toArray, z.array(z.string().min(1)).max(MAX_POST_ATTACHMENTS)),
    reaction: z.enum(ReactionEnum),
    id: isObjectId()
}




export const createpostSchema = {
    body: z.strictObject({
        content: postFields.content.optional(),
        availability: postFields.availability.optional(),
        allowComments: postFields.allowComments.optional(),
        tags: postFields.tags.optional()
    })
}


export const listPostsSchema = {
    query: z.strictObject({
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(10),
        userId: postFields.id.optional()
    })
}

export const postParamsSchema = {
    params: z.strictObject({
        postid: postFields.id
    })
}


export const UpdatePost = {
    params: z.strictObject({
        postid: postFields.id
    }),
    body: z.strictObject({
        content: postFields.content.optional(),
        availability: postFields.availability.optional(),
        allowComments: postFields.allowComments.optional(),
        tags: postFields.tags.optional(),
        removeAttchment: postFields.removeAttachments.optional()

    })
}


export type UpdatePost = z.infer<typeof UpdatePost.body>
export type listPostsData = z.infer<typeof listPostsSchema.query>



export type TCreatePost = z.infer<typeof createpostSchema.body>

export const reactPostSchema = {
    params: z.strictObject({
        postId: postFields.id
    }),
    body: z.strictObject({
        reaction: postFields.reaction
    })
}
export type reactPostData = z.infer<typeof reactPostSchema.body>
