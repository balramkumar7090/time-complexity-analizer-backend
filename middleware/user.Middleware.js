const wbt=require("jsonwebtoken")
const User=require("../models/user.Model")


const auth = (req, res, next) => {
    try {
        const header = req.headers.authorization;
        console.log(req.headers.authorization)

        if (!header) {
            return res.status(401).json({ message: "No token provided" });
        }

        if (!header.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Invalid token format" });
        }

        const token = header.split(" ")[1];

        if (!token || token === "undefined") {
            return res.status(401).json({ message: "Token missing or invalid" });
        }

        const decoded = wbt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();

    } catch (error) {
        console.log("JWT ERROR:", error.message);

        return res.status(401).json({
            message: error.message
        });
    }
};

module.exports={auth}