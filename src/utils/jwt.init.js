import bcrypt from "bcrypt"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
dotenv.config()

export const generateAccessToken = (userId, sessionId, response) => {
    const accessToken = jwt.sign(
        {
            user_id: userId,
            sessionId: sessionId
        },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
    );
    
    response.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 15 * 60 * 1000 // 15 min
    });
}

export const generateRefreshToken = async (response, userId) => {

    const refreshToken = jwt.sign(
        { user_id: userId },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )
    const salt = await bcrypt.genSalt(10);
    const refreshTokenHash = await bcrypt.hash(refreshToken, salt)

    response.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return refreshTokenHash
}
