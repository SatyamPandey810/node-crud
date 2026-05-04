import redis from "redis"
import dotenv from "dotenv"
dotenv.config();

const redisClient = redis.createClient({
    url: process.env.REDIS_URL
})

redisClient.connect().then(() => console.log("Redish connected")
).catch((err) => {
    console.log(err);
})

export default redisClient;