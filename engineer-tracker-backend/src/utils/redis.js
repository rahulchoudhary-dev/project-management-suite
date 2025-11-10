const Redis = require("ioredis");

const redis = new Redis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT || 6379),
  password: process.env.REDIS_PASSWORD || undefined,
  tls: process.env.REDIS_TLS === "true" ? {} : undefined,

  retryStrategy(times) {
    return Math.min(times * 200, 2000);
  },

  maxRetriesPerRequest: 3,
  enableOfflineQueue: true,
});

redis.on("connect", () => console.log("[Redis] Connected"));
redis.on("ready", () => console.log("[Redis] Ready to use"));
redis.on("error", (err) => console.error("[Redis] Error:", err.message));
redis.on("close", (err) => console.log("[Redis] Connection closed"));
redis.on("reconnecting", () => console.log("[Redis] Reconnecting..."));

process.on("SIGTERM", async () => {
  console.log("[Redis] Closing connection...");
  await redis.quit();
  process.exit(0);
});

module.exports = redis;
