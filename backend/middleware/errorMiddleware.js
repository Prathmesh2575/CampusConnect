
const notFound = (req, res) => {

    res.status(404).json({
        message: "API route not found"
    });
};

const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = 500;
    let message = "Internal server error";

    if (err.name === "ValidationError") {

        statusCode = 400;
        message = "Invalid input data";

    } else if (err.name === "CastError") {

        statusCode = 400;
        message = "Invalid resource ID";

    } else if (err.code === 11000) {

        statusCode = 409;
        message = "Duplicate record already exists";

    } else if (err.type === "entity.parse.failed") {

        statusCode = 400;
        message = "Invalid JSON request";

    } else if (err.type === "entity.too.large") {

        statusCode = 413;
        message = "Request body is too large";

    } else if (
        Number.isInteger(err.status) &&
        err.status >= 400 &&
        err.status < 500
    ) {

        statusCode = err.status;
        message = "Invalid request";

    }

    if (statusCode === 500) {
        console.error("Unhandled error:", err.name);

        if (process.env.NODE_ENV === "development") {
            console.error(err.message);
        }
    }

    res.status(statusCode).json({
        message
    });
};

module.exports = {
    notFound,
    errorHandler
};
