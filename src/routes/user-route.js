import dotenv from "dotenv";
dotenv.config();
import { Router } from 'express';
import { verifyToken, checkRole } from '../middleware/jwt.middleware.js';
import { deleteUserById, getUserById, getUsers, loginUser, registerUser, updateUserById } from '../controllers/user-controller.js';
import { check } from "express-validator";

// Defining Routes for User Operations
const router = Router();

// app.js defines the base path as /api/user

// POST /api/user/register - Create a new user
router.post('/register',[
	check('email').isEmail().normalizeEmail().trim(),
	check('username').isLength({ min: process.env.USER_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USER_MIN_LENGTH} characters long`)
	.trim(),
	check('password').isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
	check('firstName').optional().isString().trim().escape(),
	check('lastName').optional().isString().trim().escape(),
	check('birthdate').optional().isISO8601().toDate(),
], registerUser);

// POST /api/user/login - Login an existing user
router.post('/login', [
	check('username').isLength({ min: process.env.USER_MIN_LENGTH })
	.withMessage(`Username must be at least ${process.env.USER_MIN_LENGTH} characters long`)
	.trim(),
	check('password').isLength({ min: process.env.PASSWORD_MIN_LENGTH })
	.withMessage(`Password must be at least ${process.env.PASSWORD_MIN_LENGTH} characters long`)
	.matches(/\d/).withMessage('Password must contain a number')
	.matches(/[A-Z]/).withMessage('Password must contain an uppercase letter')
	.trim().escape(),
], loginUser);

// GET /api/user/list - Get all users
router.get('/list', verifyToken, getUsers);

// Get /api/user/:id - Get a user by ID
router.get('/:id', verifyToken, getUserById);

// PUT /api/user/:id - Update a user by ID
router.put('/:id', verifyToken, updateUserById);

// DELETE /api/user/:id - Delete a user by ID
router.delete('/:id', verifyToken, deleteUserById);

export default router; // Exporting Routes Module