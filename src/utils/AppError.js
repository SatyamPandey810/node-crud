// src/utils/AppError.js
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;           // ← Important: statusCode (number)
        this.status = statusCode < 500 ? 'fail' : 'error';   // string for your own use
        Error.captureStackTrace(this, this.constructor);
    }
}

export { AppError };