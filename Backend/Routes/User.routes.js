import express from "express";
import { getme, updateProfile } from "../controllers/userControllers.js";
import { protectedRoutes, adminOnly } from "../middleware/auth.middleware.js";

const userRoutes = express.Router();

// 👤 Logged-in users only
userRoutes.get("/getme", protectedRoutes, getme);
userRoutes.put("/update-profile", protectedRoutes, updateProfile);

// 👑 Admin-only route (CTF target)
userRoutes.get(
  "/admin/dashboard",
  protectedRoutes,
  adminOnly,
  (req, res) => {
    res.json({
      message: "Admin access granted",
      flag: "FLAG{separate_routes_working}",
    });
  }
);

export default userRoutes;
