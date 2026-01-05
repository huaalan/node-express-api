import dotenv from "dotenv";
dotenv.config();
import { Router } from "express";
import { verifyToken, checkRole } from "../middleware/jwt.middleware.js";
import { 
	validateUserRegistration, 
	validateUserLogin, 
	validateUserUpdate, 
	validateRequiredPassword, 
	validateMongoId 
} from "../middleware/validate.middleware.js";
import * as UserController from "../controllers/user-controller.js";

// Defining Routes for User Operations
const router = Router();

// app.js defines the base path as /api/user

// POST /api/user/register - Create a new user
router.post("/register", validateUserRegistration, UserController.registerUser);

// POST /api/user/login - Login an existing user
router.post("/login", validateUserLogin, UserController.loginUser);

// POST /api/user/logout - Logout a user
router.post("/logout", verifyToken, UserController.logoutUser);

// GET /api/user/list - Get all users
router.get("/list", verifyToken, UserController.getUsers);

// Get /api/user/:id - Get a user by ID
router.get("/:id", verifyToken, validateMongoId, UserController.getUserById);

// PUT /api/user/:id - Update a user by ID
router.put("/:id", verifyToken, validateMongoId, validateUserUpdate, UserController.updateUserById);

// PUT /api/user/:id/change-password - Change password
router.put("/:id/change-password", verifyToken, validateRequiredPassword, validateMongoId, UserController.changePassword);

// DELETE /api/user/:id - Delete a user by ID
router.delete("/:id", verifyToken, validateMongoId, UserController.deleteUserById);

export default router; // Exporting Routes Module
