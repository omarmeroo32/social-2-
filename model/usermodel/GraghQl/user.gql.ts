import { GraphQLInt, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { fields } from "../../../Graph.Ql/Schema.types.Gql";
import { mutationss, userType } from "./user.types.gql";

import UserREsolver from "./user.resolve"



export class UserQL {
    querys: fields = {
        sayHello: {
            type: new GraphQLList(userType),
            resolve: UserREsolver.sehello
        },
        Numbers: {
            type: GraphQLString,
            args: {
                name: {
                    type: new GraphQLNonNull(GraphQLString), // عادي انك تحط الديفولت فاليو رقم مش لازم 
                    description: "username",
                    default: {
                        value: "omar"
                    }

                },
                age: {
                    type: new GraphQLNonNull(GraphQLInt),
                    description: "age member",
                    default: {
                        value: 2
                    }
                }
            },
            resolve: UserREsolver.Number
        }


    }
    mutations: fields = {
        mutationss: {
            type: GraphQLInt,
            resolve: UserREsolver.nanoomar
        }
    }



}


export default new UserQL()
