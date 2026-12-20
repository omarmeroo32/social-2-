"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = exports.clients = void 0;
const redis_1 = require("redis");
const config_js_1 = require("../config.js");
exports.clients = (0, redis_1.createClient)({
    socket: {
        host: config_js_1.host ?? "127.0.0.1",
        port: Number(config_js_1.ports ?? 6379)
    },
    ...(config_js_1.username ? { username: config_js_1.username } : {}),
    ...(config_js_1.passwerd ? { password: config_js_1.passwerd } : {})
});
exports.clients.on("error", (error) => {
    console.error("Redis client error:", error);
});
const connectRedis = async () => {
    if (!exports.clients.isOpen) {
        await exports.clients.connect();
    }
};
exports.connectRedis = connectRedis;
//# sourceMappingURL=Redis.connect.js.map