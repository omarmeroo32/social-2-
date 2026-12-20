import { GraphQLID, GraphQLInt, GraphQLObjectType, GraphQLStreamDirective, GraphQLString } from "graphql";
import UserREsolver from "./user.resolve"




export const userType = new GraphQLObjectType({
    name: "user",
    fields: {
        name: { type: GraphQLString },
        age: { type: GraphQLInt }
    }
})



export const mutationss = new GraphQLObjectType({
    name: "mutation",
    fields: {
        nanoomar: {
            type: GraphQLInt,
            // resolve: UserREsolver.nanoomar
        }
    }
})