import { User } from '../database/user-model.js'; // Import the User model

// Create a new user
async function createUser(body) {
    if (!body.name || !body.email) throw new Error('Missing required fields');
    const user = await User.create(body);
    if (!user) throw new Error('Failed to create user');
    return user;
}

// Get a user by ID
async function getUserById(id) {
    const user = await User.findById(id);
    if (!user) throw new Error(`User with id ${id} not found`);
    return user;
}

// Get all users
async function getUsers() {
    const users = await User.find();
    if (users.length === 0) throw new Error('No users found');
    return users;
}

// Update a user by ID
async function updateUser(id, body) {
    if (!body.name || !body.email) throw new Error('Missing required fields');
    const user = await User.findByIdAndUpdate(id, body, { new: true });
    if (!user) throw new Error(`User with id ${id} not found`);
    return user;
}

// Delete a user by ID
async function deleteUser(id) {
    const user = await User.findByIdAndDelete(id);
    if (!user) throw new Error(`User with id ${id} not found`);
    return user;
}

export { createUser, getUserById, getUsers, updateUser, deleteUser };