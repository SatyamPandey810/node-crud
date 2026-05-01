import express from "express"
import { userController } from "../controllers/userAuth.controller.js"
import { validate } from "../middlewares/validate.middleware.js"
import { userRegisterSchema } from "../validation/auth.validation.js"
const router = express.Router()


router.post("/register", validate(userRegisterSchema), userController)


export default router