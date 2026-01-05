import { Router } from 'express';
import { verifyAccessToken } from '../middleware/jwt.middleware.js';
import { getUserRoles } from '../controllers/user-role-controller.js';

// Defining Routes for User Operations
const router = Router();

// app.js defines the base path as /api/user-role

// GET /api/user-role/list - Get all users
router.get('/list', verifyAccessToken, getUserRoles);

export default router; // Exporting Routes Module