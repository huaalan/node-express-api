import * as userService from "../services/user-service.js";
import { generateToken } from "../middleware/jwt.middleware.js";
import { validationResult } from "express-validator";

// Create a new user
export const registerUser = async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { firstName, lastName, birthdate, gender, email, username, password, role } = req.body;
	try {
		const user = await userService.createUser({
			firstName,
			lastName,
			birthdate,
			gender,
			email,
			username,
			password,
			role,
		});
		const token = generateToken(user);
		res.send({ user, token });
	} catch (error) {
		console.error("Error in signup controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// User login
export const loginUser = async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { username, password } = req.body;
	if (!username || !password) return res.status(401).send({ message: 'Username and password are required' });
	try {
		const user = await userService.loginUser(username, password);
		const token = generateToken(user);
		res.send({ user, token });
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

// Get a user by ID
export const getUserById = async (req, res) => {
	const { id } = req.params;

	try {
		const user = await userService.getUserById(id);
		res.send(user);
	} catch (error) {
		console.error("Error in getUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}	
};

// Update a user
export const updateUserById = async (req, res) => {
	const { id } = req.params;
	const { name, email, age } = req.body;

	try {
		const user = await userService.updateUser(id, { name, email, age });
		const token = generateToken(user);
		res.send({ user, token});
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
