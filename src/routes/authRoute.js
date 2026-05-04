import express from "express"
import { userController } from "../controllers/userAuth.controller.js"
import { validate } from "../middlewares/validate.middleware.js"
import { userRegisterSchema } from "../validation/auth.validation.js"
import { apiLimiter } from "../middlewares/rateLimiter.js"
const router = express.Router()


router.post("/register", apiLimiter,validate(userRegisterSchema), userController)


export default router