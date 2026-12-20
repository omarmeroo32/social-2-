import { Model, QueryFilter, QueryOptions, UpdateQuery, UpdateWithAggregationPipeline } from "mongoose";
export declare class BseRepo<T> {
    protected readonly model: Model<T>;
    constructor(model: Model<T>);
    find(filter: QueryFilter<T>, options?: QueryOptions<T>): Promise<any>;
    findOne(filter: QueryFilter<T>, options?: QueryOptions<T>): Promise<any>;
    create(data: Partial<T>): Promise<any>;
    countDocuments(filter: QueryFilter<T>): Promise<any>;
    updateMany(filter: QueryFilter<T>, update: UpdateQuery<T>): Promise<any>;
    findOneAndUpdate(filter: QueryFilter<T>, update: UpdateQuery<T> | UpdateWithAggregationPipeline, options?: QueryOptions<T>): Promise<any>;
}
//# sourceMappingURL=base.repo.d.ts.map