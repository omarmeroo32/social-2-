import mongoose from "mongoose";
import { mongo } from "../config.js";
import chalk from "chalk";

export const tryconnection = async () => {
    if (!mongo) {
        throw new Error("Db_Mongo_UrL must be configured");
    }
    await mongoose.connect(mongo);
    console.log(chalk.green("connected mongos"));
}