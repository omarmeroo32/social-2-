import { GraphQLObjectType, GraphQLSchema } from "graphql";
import UserQL from "../model/usermodel/GraghQl/user.gql.js";

const query = new GraphQLObjectType({
    name: "Query",
    fields: UserQL.querys
});

const mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: UserQL.mutations
});

export const schema = new GraphQLSchema({ query, mutation });
