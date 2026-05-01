import { successResponse } from "../middlewares/errorMiddleware.js";
import { registerUser } from "../services/user.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const userController = asyncHandler(async (req, res) => {
    const { data } = req.body;
    const ip = req.ip;
    const userAgent = req.headers["user-agent"]
    const user = await registerUser(req.body, ip, userAgent, res);
    return successResponse(res, [], "User created successfully", 200);
})