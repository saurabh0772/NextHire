/**
 * Wraps async Express route handlers and forwards rejected promises to error middleware.
 */
export const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch(next);
    };
};

