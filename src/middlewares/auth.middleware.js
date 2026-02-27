const jwt = require("jsonwebtoken");
const userModel = require("../models/userSchema");

const authMiddleware = async (req, res, next) => {
  try {
    // get token from cookie OR Authorization header
    const token =
      req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token is missing",
        status: "Failed",
      });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // find user
    const user = await userModel.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
        status: "Failed",
      });
    }

    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Token is invalid or expired",
      status: "Failed",
    });
  }
};

module.exports = { authMiddleware };
