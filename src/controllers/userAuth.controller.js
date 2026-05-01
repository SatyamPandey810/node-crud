import { successResponse } from "../middlewares/errorMiddleware.js";
import { registerUser } from "../services/user.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const userController = asyncHandler(async (req, res) => {
    const { data } = req.body;
    const user = await registerUser(req.body);

    return res.status(200).json(
        successResponse("user created successfully", 200)
    );
   // successResponse(res, user, "User registered successfully");


})