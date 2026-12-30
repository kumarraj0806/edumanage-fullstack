function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    console.error("API Error:", err.code || err.name);

    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            success: false,
            message: "Roll number or email already exists"
        });
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }

    if (err.type === "entity.too.large") {
        return res.status(413).json({ success: false, message: "Request body too large" });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}

module.exports = errorHandler;