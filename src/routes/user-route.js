import { Router } from 'express';
import { deleteUserById, getUsers, loginUser, registerUser, updateUserById } from '../controllers/user-controller.js';

// Defining Routes for User Operations
const router = Router();

// app.js defines the base path as /api/user

// POST /api/user/register - Create a new user
router.post('/register', registerUser);

// POST /api/user/login - Login an existing user
router.post('/login', loginUser);

// GET /api/user/list - Get all users
router.get('/list', getUsers);

// PUT /api/user/:id - Update a user by ID
router.put('/:id', updateUserById);

// DELETE /api/user/:id - Delete a user by ID
router.delete('/:id', deleteUserById);

export default router; // Exporting Routes Module