"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const user_gql_js_1 = __importDefault(require("../model/usermodel/GraghQl/user.gql.js"));
const query = new graphql_1.GraphQLObjectType({
    name: "Query",
    fields: user_gql_js_1.default.querys
});
const mutation = new graphql_1.GraphQLObjectType({
    name: "Mutation",
    fields: user_gql_js_1.default.mutations
});
exports.schema = new graphql_1.GraphQLSchema({ query, mutation });
//# sourceMappingURL=Schema.Gql.js.map