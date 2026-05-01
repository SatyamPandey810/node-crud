
import prisma from "../config/prisma.config.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import bcrypt from "bcrypt"

const proccessData = (data) => {

    return {
        name: data.name,
        email: data.email,
        password: data.password
    }
}

export const registerUser = async (data) => {
    const processed = proccessData(data);
    const existingUser = await prisma.user.findFirst({
        where: {
            email: processed.email
        }
    })
    if (existingUser) {
        throw new AppError("User already exists", 409);
    }
    const salt = await bcrypt.genSalt(10);
    const haspassword = await bcrypt.hash(processed.password, salt)
    const finalData = {
        name: processed.name,
        email: processed.email,
        password: haspassword
    }
    await prisma.user.create({
        data: finalData,
    })
}