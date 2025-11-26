import * as userRoleService from "../services/user-role-service.js";

// Get all users
export const getUserRoles = async (_, res) => {
	try {
		const userRoles = await userRoleService.getUserRoles();
		res.send(userRoles);
	} catch (error) {
		console.error("Error in getUsers controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};