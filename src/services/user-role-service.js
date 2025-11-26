import { UserRole } from "../database/user-role-model.js";

// Get all user roles
async function getUserRoles() {
	const userRoles = await UserRole.find();
	if (userRoles.length === 0) throw new Error('No roles found');
	return userRoles;
}

export { getUserRoles };