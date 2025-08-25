import * as userService from '../services/user-service.js';

// Create a new user
export const registerUser = async (req, res) => {
	console.log("signup");
	const { name, email, age } = req.body;

	try {
		const user = await userService.createUser({ name, email, age });
		res.send(user);
	} catch (error) {
		console.error("Error in signup controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// User login
export const loginUser = async (req, res) => {
	const { username, password } = req.body;
	try {
		const user = await userService.loginUser({ username, password });
		res.send({ user });
	} catch (error) {
		console.error("Error in login controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Get all users
export const getUsers = async (_, res) => {
	try {
		const users = await userService.getUsers();
		res.send(users);
	} catch (error) {
		console.error("Error in getUsers controller", error);
		res.status(500).json({ message: "Internal server error" });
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
		console.error("Error in updateUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Delete a user
export const deleteUserById = async (req, res) => {
	const { id } = req.params;

	try {
		const user = await userService.deleteUser(id);
		res.send(user);
	} catch (error) {
		console.error("Error in deleteUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};