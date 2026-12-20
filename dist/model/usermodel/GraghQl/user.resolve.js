"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user = [{
        name: "omar",
        age: 23
    }];
class UserREsolver {
    sehello() {
        return user;
    }
    Number(_, args) {
        return `hello ${args.name} and ${args.age} to gather`;
    }
    nanoomar() {
        return 10;
    }
}
exports.default = new UserREsolver();
//# sourceMappingURL=user.resolve.js.map