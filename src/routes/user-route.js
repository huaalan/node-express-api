import dotenv from "dotenv";
dotenv.config();
import { Router } from "express";
import { verifyAccessToken, verifyRefreshToken, checkRole } from "../middleware/jwt.middleware.js";
import { 
	validateUserRegistration, 
	validateUserLogin, 
	validateUserUpdate, 
	validateRequiredPassword, 
	validateMongoId 
} from "../middleware/validate.middleware.js";
import {
	getUsers,
	getUserById,
	updateUserById,
	changePassword,
	deleteUserById
} from "../controllers/user-controller.js";
import { registerUser, loginUser, rotateRefreshToken, logoutUser } from "../controllers/auth-controller.js";

// Defining Routes for User Operations
const router = Router();

// app.js defines the base path as /api/user

// POST /api/user/register - Create a new user
router.post("/register", validateUserRegistration, registerUser);

// POST /api/user/login - Login an existing user
router.post("/login", validateUserLogin, loginUser);

// POST /api/user/refresh-token - Refresh access token
router.post("/refresh-token", verifyRefreshToken, rotateRefreshToken);

// POST /api/user/logout - Logout a user
router.post("/logout", verifyAccessToken, logoutUser);

// GET /api/user/list - Get all users
router.get("/list", verifyAccessToken, getUsers);

// Get /api/user/:id - Get a user by ID
router.get("/:id", verifyAccessToken, validateMongoId, getUserById);

// PUT /api/user/:id - Update a user by ID
router.put("/:id", verifyAccessToken, validateMongoId, validateUserUpdate, updateUserById);

// PUT /api/user/:id/change-password - Change password
router.put("/:id/change-password", verifyAccessToken, validateRequiredPassword, validateMongoId, changePassword);

// DELETE /api/user/:id - Delete a user by ID
router.delete("/:id", verifyAccessToken, validateMongoId, deleteUserById);

export default router; // Exporting Routes Module
