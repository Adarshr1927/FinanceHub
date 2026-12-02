// JWT Authentication Middleware
// Verifies Bearer tokens on protected endpoints and optionally attaches req.user

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const getJwtSecret = () => {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable is required in production");
  }
  return "financehub_dev_jwt_secret_change_me";
};

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }
  return null;
};

// Strictly protects routes: requires a valid Bearer JWT
const protect = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) {
      res.status(401);
      throw new Error("Not authorized. Please sign in to continue.");
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      res.status(401);
      throw new Error("User account no longer exists");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      res.status(401);
      return next(new Error("Session expired or invalid token. Please sign in again."));
    }
    next(error);
  }
};

// Attaches req.user if a valid Bearer JWT is sent, otherwise continues as guest
const optionalAuth = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) return next();

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.id).select("-password");
    if (user) {
      req.user = user;
    }
  } catch {
    // Allow guest submission even if an expired/stale token was sent
  }
  next();
};

module.exports = { protect, optionalAuth, getJwtSecret };
