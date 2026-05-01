import joi from 'joi';

export const userRegisterSchema = joi.object({
    name: joi.string().min(3).max(30).required().messages({
        "string.min": "Name must be at least 3 characters",
        "any.required": "Name is required",
    }),
    email: joi.string().email().required(),
    password: joi.string().min(6).required().messages({
        "string.min": "Password must be at least 6 characters",
        "any.required": "Password is required",
    })
})