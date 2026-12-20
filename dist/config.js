"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Buffers = exports.APPLICTION_NAME = exports.SECRIT_ACCESS_KEY = exports.ACCESS_KEY = exports.BUCKUP_NAME = exports.REGIAN = exports.APPLICATION_NAME = exports.BUket = exports.PAPLIC = exports.END = exports.SECRETKEY = exports.ACCESSR2 = exports.REFRESH = exports.ACCESS = exports.emailPass = exports.emailUser = exports.ports = exports.host = exports.username = exports.passwerd = exports.mongo = exports.port = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: process.env.ENV_FILE ?? "config/.env" });
exports.port = process.env.PORT ?? process.env.port ?? "3000";
exports.mongo = process.env.Db_Mongo_UrL;
exports.passwerd = process.env.passwerd_Redos;
exports.username = process.env.username_Redis;
exports.host = process.env.host_Redis;
exports.ports = process.env.port_Redis;
exports.emailUser = process.env.EMAIL;
exports.emailPass = process.env.PASS_EMAIL;
exports.ACCESS = process.env.ACCESS_TOKEN_SECRIT;
exports.REFRESH = process.env.REFRESHTOKEN_TOKEN_SECRIT;
/// R2 CLOUDE
exports.ACCESSR2 = process.env.ACCESS_TOKEN;
exports.SECRETKEY = process.env.ACCESS_TOKEN_SECRET_KEY;
exports.END = process.env.END_POINT;
exports.PAPLIC = process.env.PAUBLIC_URL;
exports.BUket = process.env.BUCET_NAME;
exports.APPLICATION_NAME = process.env.APPLICATION_NAME;
////////////////// aws
exports.REGIAN = process.env.REGIAN;
exports.BUCKUP_NAME = process.env.BUCKUP_NAME;
exports.ACCESS_KEY = process.env.ACCESS_KEY;
exports.SECRIT_ACCESS_KEY = process.env.SECRIT_ACCESS_KEY;
exports.APPLICTION_NAME = process.env.APPLICTION_NAME;
//buffer 
exports.Buffers = process.env.Buffer;
//# sourceMappingURL=config.js.map