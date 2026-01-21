import jwt from "jsonwebtoken";
import User from "../Models/User.js";

/* =========================
   🔐 PROTECTED ROUTES
   ========================= */
export const protectedRoutes = async (req, res, next) => {
  try {
    const authToken = req.cookies.token;

    if (!authToken) {
      return res
        .status(401)
        .json({ error: "Unauthorized: Token not provided" });
    }

    // ✅ verify token
    const decoded = jwt.verify(authToken, process.env.JWT_SECRET);

    // ✅ IMPORTANT: use decoded.id (not userId)
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // attach full user to request
    req.user = user;
    next();
  } catch (error) {
    console.log(`Error in protectedRoutes: ${error}`);
    res.status(401).json({ error: "Unauthorized: Invalid token" });
  }
};

/* =========================
   👑 ADMIN ONLY
   ========================= */
export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin access only" });
  }
  next();
};
