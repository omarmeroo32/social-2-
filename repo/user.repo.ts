import { BseRepo } from "./base.repo.js";
import { userModel } from "../Db/model/user.js";
import type { IUser } from "../model/usermodel/user.types.js";

export class UserRepo extends BseRepo<IUser> {
    constructor() {
        super(userModel);
    }
}
