import type { GraphQLFieldConfig } from "graphql";

export type fields = Record<string, GraphQLFieldConfig<any, any, any>>;
