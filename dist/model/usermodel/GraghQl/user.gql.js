"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserQL = void 0;
const graphql_1 = require("graphql");
const user_types_gql_1 = require("./user.types.gql");
const user_resolve_1 = __importDefault(require("./user.resolve"));
class UserQL {
    querys = {
        sayHello: {
            type: new graphql_1.GraphQLList(user_types_gql_1.userType),
            resolve: user_resolve_1.default.sehello
        },
        Numbers: {
            type: graphql_1.GraphQLString,
            args: {
                name: {
                    type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString), // عادي انك تحط الديفولت فاليو رقم مش لازم 
                    description: "username",
                    default: {
                        value: "omar"
                    }
                },
                age: {
                    type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLInt),
                    description: "age member",
                    default: {
                        value: 2
                    }
                }
            },
            resolve: user_resolve_1.default.Number
        }
    };
    mutations = {
        mutationss: {
            type: graphql_1.GraphQLInt,
            resolve: user_resolve_1.default.nanoomar
        }
    };
}
exports.UserQL = UserQL;
exports.default = new UserQL();
//# sourceMappingURL=user.gql.js.map