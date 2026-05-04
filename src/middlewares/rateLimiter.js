import rateLimit from "express-rate-limit";
import setLogger from "../utils/logger.js";
const logger = setLogger()

// fixed window rate limit
export const apiLimiter = rateLimit({
    windowMs: 60 * 500,          // 1 minute
    max: 3,                      // 30 requests per minute
    message: {
        success: false,
        message: "Too many requests from this IP."
    },
    standardHeaders: true,
    legacyHeaders: false,

    handler: (req, res) => {      
        const ip = req.ip || req.connection?.remoteAddress || "Unknown";
        logger.warn(`Rate limit exceeded for REGISTER | IP: ${ip} | Limit: 5/15min`);
        res.status(429).json({
            success: false,
            message: "Too many registration attempts. Please try again after 30 seconds."
        });
    }
});