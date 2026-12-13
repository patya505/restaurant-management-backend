const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Check token availability
        if (!authHeader) {
            return res.status(401).send({
                success: false,
                message: "Please provide token"
            });
        }

        // Check Bearer format
        const parts = authHeader.split(" ");

        if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
            return res.status(401).send({
                success: false,
                message: "Invalid token format"
            });
        }

        const token = parts[1];

        // Verify JWT
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decode;

        next();

    } catch (error) {
        return res.status(401).send({
            success: false,
            message: "Invalid or expired token"
        });
    }
};