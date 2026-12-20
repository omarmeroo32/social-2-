import { BseRepo } from "./base.repo.js";
import { FrindRequstModel } from "../Db/model/Frind.Requst.js";
import type { IRequstFrind } from "../model/usermodel/user.types.js";

export class FrindRepo extends BseRepo<IRequstFrind> {
    constructor() {
        super(FrindRequstModel);
    }
}
