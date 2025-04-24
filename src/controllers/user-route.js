import { Router } from 'express';
import * as userService from '../services/user-service.js';

const router = Router();

// Create a new user
router.post('/signup', async (req, res) => {
    console.log("signup");
    const { name, email, age } = req.body;

    try {
        const user = await userService.createUser({ name, email, age });
        res.send(user);
    } catch (error) {
        console.error(error);
        res.status(500).send(error);
    }
});

// Get all users
router.get('/users', async (req, res) => {
    try {
        const users = await userService.getUsers();
        res.send(users);
    } catch (error) {
        console.error(error);
        res.status(500).send(error);
    }
});

// Update a user
router.put('/users/:id', async (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;

    try {
        const user = await userService.updateUser(id, { name, email, age });
        res.send(user);
    } catch (error) {
        console.error(error);
        res.status(500).send(error);
    }
});

// Delete a user
router.delete('/users/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const user = await userService.deleteUser(id);
        res.send(user);
    } catch (error) {
        console.error(error);
        res.status(500).send(error);
    }
});

export default router; // Exporting Routes Module