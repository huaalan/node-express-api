import * as userService from "../services/user-service.js";
import { generateToken } from "../middleware/jwt.middleware.js";
import { validationResult } from "express-validator";

// Create a new user
const registerUser = async (req, res) => {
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
		res.send({
			user,
			token,
			message: "User registered successfully"
		});
	} catch (error) {
		if (error.code === 'ERR_DUPLICATE_EMAIL' || error.code === 'ERR_DUPLICATE_USERNAME') {
			return res.status(409).json({ message: "Email or username already in use", code: error.code });
		}
		console.error("Error in signup controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// User login
const loginUser = async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { username, password } = req.body;
	if (!username || !password) return res.status(401).send({ message: "Username and password are required" });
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
const getUsers = async (_, res) => {
	try {
		const users = await userService.getUsers();
		res.send(users);
	} catch (error) {
		console.error("Error in getUsers controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Get a user by ID
const getUserById = async (req, res) => {
	const { id } = req.params;
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	try {
		const user = await userService.getUserById(id);
		res.send(user);
	} catch (error) {
		console.error("Error in getUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Update a user
const updateUserById = async (req, res) => {
	const { id } = req.params;
	const { name, email, age } = req.body;
	try {
		const user = await userService.updateUser(id, { name, email, age });
		const token = generateToken(user);
		res.send({ user, token });
	} catch (error) {
		console.error("Error in updateUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

const changePassword = async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { id } = req.params;
	const { newPassword } = req.body;
	try {
		const user = await userService.changePassword(id, newPassword);
		res.send(user);
	} catch (error) {
		console.error("Error in changePassword controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Delete a user
const deleteUserById = async (req, res) => {
	const { id } = req.params;
	try {
		const user = await userService.deleteUser(id);
		res.send(user);
	} catch (error) {
		console.error("Error in deleteUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export { registerUser, loginUser, getUsers, getUserById, updateUserById, changePassword, deleteUserById };
