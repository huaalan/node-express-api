import * as userService from "../services/user-service.js";
import { validationResult } from "express-validator";

// Get all users
export async function getUsers(_, res) {
	try {
		const users = await userService.getUsers();
		res.send(users);
	} catch (error) {
		console.error("Error in getUsers controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Get a user by ID
export async function getUserById(req, res) {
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
export async function updateUserById(req, res) {
	const { id } = req.params;
	const { name, email, age } = req.body;
	try {
		const user = await userService.updateUser(id, { name, email, age });
		res.send({ user });
	} catch (error) {
		console.error("Error in updateUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export async function changePassword(req, res) {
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
export async function deleteUserById(req, res) {
	const { id } = req.params;
	try {
		const user = await userService.deleteUser(id);
		res.send(user);
	} catch (error) {
		console.error("Error in deleteUserById controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};