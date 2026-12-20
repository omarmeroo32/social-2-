import { createClient } from "redis";
import { host, passwerd, ports, username } from "../config.js";

export const clients = createClient({
    socket: {
        host: host ?? "127.0.0.1",
        port: Number(ports ?? 6379)
    },
    ...(username ? { username } : {}),
    ...(passwerd ? { password: passwerd } : {})
});

clients.on("error", (error) => {
    console.error("Redis client error:", error);
});

export const connectRedis = async () => {
    if (!clients.isOpen) {
        await clients.connect();
    }
};
