import { BseRepo } from "./base.repo.js";
import { commentModel } from "../Db/model/Comment.js";
import type { IComment } from "../model/CommentModel/Comments.Types.js";

export class CommentRepo extends BseRepo<IComment> {
    constructor() {
        super(commentModel);
    }
}
