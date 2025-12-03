import { UserRole } from "../database/user-role-model.js";
import { User } from "../database/user-model.js";

// Create a new user role
async function createUserRole(body) { // use body in case model has more fields later
	if (!body.roleName) throw new Error('Missing required fields');
	
	let userRole;
	try {
		userRole = await UserRole.create(body);
	} catch (error) {
		if (error.code === 11000) { // Duplicate key error code
			throw new Error('Failed to create user role. This role already exists.');
		}
		throw new Error('Failed to create user role');
	}

	return userRole;
}

// Get all user roles
async function getUserRoles() {
	const userRoles = await UserRole.find();
	if (userRoles.length === 0) throw new Error('No roles found');

	return userRoles;
}

// Get a user role by name
async function getUserRoleByName(roleName) {
	if (!roleName) throw new Error('Missing required fields');

	const userRole = await UserRole.findOne({ roleName });
	if (!userRole) throw new Error(`User role with name ${roleName} not found`);

	return userRole;
}

// Delete a role by name
async function deleteUserRole(roleName) {
	if (!roleName) throw new Error('Missing required fields');

	// Prevent deletion of the admin role
	if (roleName === 'admin') throw new Error('Cannot delete admin role'); 

	// Check if any users are assigned this role
	const countUsersWithRole = await User.countDocuments({ role: roleName });
	if (countUsersWithRole > 0) throw new Error(`Cannot delete role ${roleName} as it is assigned to existing users`);

	const userRole = await UserRole.findOneAndDelete({ roleName });
	if (!userRole) throw new Error(`User role with name ${roleName} not found`);

	return userRole;
}

export { createUserRole, getUserRoles, getUserRoleByName, deleteUserRole };