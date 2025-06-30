import { Router } from 'express';
import { deleteUserById, getUsers, signupUser, updateUserById } from '../controllers/user-controller.js';


const router = Router();

router.post('/signup', signupUser);
router.get('/', getUsers);
router.put('/:id', updateUserById);
router.delete('/:id', deleteUserById);

export default router; // Exporting Routes Module