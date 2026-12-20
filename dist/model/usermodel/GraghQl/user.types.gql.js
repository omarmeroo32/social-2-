"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mutationss = exports.userType = void 0;
const graphql_1 = require("graphql");
exports.userType = new graphql_1.GraphQLObjectType({
    name: "user",
    fields: {
        name: { type: graphql_1.GraphQLString },
        age: { type: graphql_1.GraphQLInt }
    }
});
exports.mutationss = new graphql_1.GraphQLObjectType({
    name: "mutation",
    fields: {
        nanoomar: {
            type: graphql_1.GraphQLInt,
            // resolve: UserREsolver.nanoomar
        }
    }
});
//# sourceMappingURL=user.types.gql.js.map