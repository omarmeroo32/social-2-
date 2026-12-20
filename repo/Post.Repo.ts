import { BseRepo } from "./base.repo.js";
import { postModel } from "../Db/model/Post.js";
import type { IPost } from "../model/PostModel/Post.Types.js";

export class PostRepo extends BseRepo<IPost> {
    constructor() {
        super(postModel);
    }
}
