
import prisma from "../config/prisma.config.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import bcrypt from "bcrypt"
import dotenv from "dotenv"
import { generateAccessToken, generateRefreshToken } from "../utils/jwt.init.js";
dotenv.config()

const proccessData = (data) => {
    return {
        name: data.name,
        email: data.email,
        password: data.password
    }
}

export const registerUser = async (data, ip, userAgent, res) => {
    const response = res;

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
    const result = await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
            data: finalData,
            select: {
                id: true,
                user_id: true
            }
        })

        const refreshTokenHashing = await generateRefreshToken(response, user.id)

        const session = await tx.user_session.create({
            data: {
                user_id: user.id,
                refreshTokenHash: refreshTokenHashing,
                ip_address: ip,
                userAgent: userAgent,
            }, select: {
                id: true,
                guid: true
            }
        })
        const generateAccessTokens = await generateAccessToken(user.id, session.guid,response)
        // console.log(generateAccessTokens);      
    })


}