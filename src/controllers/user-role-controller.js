import * as userRoleService from "../services/user-role-service.js";

// Create a new user role
export async function createUserRole(req, res) {
	const { roleName, description } = req.body;
	try {
		const userRole = await userRoleService.createUserRole({
			roleName,
			description,
		});
		res.send(userRole);
	} catch (error) {
		console.error("Error in createUserRole controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Get all user roles
export async function getUserRoles(_, res) {
	try {
		const userRoles = await userRoleService.getUserRoles();
		res.send(userRoles);
	} catch (error) {
		console.error("Error in getUsers controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export async function getUserRoleByName(req, res) {
	const { roleName } = req.params;
	try {
		const userRole = await userRoleService.getUserRoleByName(roleName);
		res.send(userRole);
	} catch (error) {
		console.error("Error in getUserRoleByName controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export async function updateUserRoleByName(req, res) {
	const { roleName } = req.params;
	const { description } = req.body;
	try {
		const userRole = await userRoleService.updateUserRole(roleName, { description });
		res.send(userRole);
	} catch (error) {
		console.error("Error in updateUserRoleByName controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export async function deleteUserRole(req, res) {
	const { roleName } = req.params;
	try {
		const userRole = await userRoleService.deleteUserRole(roleName);
		res.send(userRole);
	} catch (error) {
		console.error("Error in deleteUserRole controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};