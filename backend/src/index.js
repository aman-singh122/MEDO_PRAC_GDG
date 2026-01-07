import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

import app from "./app.js";
import main from "./config/db.js";
// import redisClient from "./config/redis.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // MongoDB
    await main();
    console.log("MongoDB Connected ✅");

    // Redis
    // await redisClient.connect();
    // console.log("Redis Connected ✅");

    // Server
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });

  } catch (err) {
    console.error("Server startup failed", err);
    process.exit(1);
  }
}

startServer();
