import * as userRoleService from "../services/user-role-service.js";

// Create a new user role
export const createUserRole = async (req, res) => {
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
export const getUserRoles = async (_, res) => {
	try {
		const userRoles = await userRoleService.getUserRoles();
		res.send(userRoles);
	} catch (error) {
		console.error("Error in getUsers controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export const getUserRoleByName = async (req, res) => {
	const { roleName } = req.params;
	try {
		const userRole = await userRoleService.getUserRoleByName(roleName);
		res.send(userRole);
	} catch (error) {
		console.error("Error in getUserRoleByName controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export const updateUserRoleByName = async (req, res) => {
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

export const deleteUserRole = async (req, res) => {
	const { roleName } = req.params;
	try {
		const userRole = await userRoleService.deleteUserRole(roleName);
		res.send(userRole);
	} catch (error) {
		console.error("Error in deleteUserRole controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};