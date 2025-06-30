import * as userService from '../services/user-service.js';

// Create a new user
export const signupUser = async (req, res) => {
	console.log("signup");
	const { name, email, age } = req.body;

	try {
		const user = await userService.createUser({ name, email, age });
		res.send(user);
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
};

// Get all users
export const getUsers = async (req, res) => {
	try {
		const users = await userService.getUsers();
		res.send(users);
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
};

// Update a user
export const updateUserById = async (req, res) => {
	const { id } = req.params;
	const { name, email, age } = req.body;

	try {
		const user = await userService.updateUser(id, { name, email, age });
		res.send(user);
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
};

// Delete a user
export const deleteUserById = async (req, res) => {
	const { id } = req.params;

	try {
		const user = await userService.deleteUser(id);
		res.send(user);
	} catch (error) {
		console.error(error);
		res.status(500).send(error);
	}
};