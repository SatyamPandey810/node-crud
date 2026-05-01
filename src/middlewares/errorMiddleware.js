const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || err.status || 500;   // ← Use statusCode first
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error"
    })
}

export const successResponse = (res, data, message = "Success", statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data
    });
};

export default errorHandler;