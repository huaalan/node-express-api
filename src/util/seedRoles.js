import { UserRole } from "../database/user-role-model.js";

const defaultRoles = [
	{	roleName: "user" },
	{	roleName: "admin" },
	{	roleName: "moderator" }
];

const createDefaultRoles = async () => {
	for (const role of defaultRoles) {
		try {
			const existingRole = await UserRole.findOne({ roleName: role.roleName });
			if (!existingRole) {
				const newRole = new UserRole(role);
				await newRole.save();
				console.log(`Role '${role.roleName}' created`);
			} else {
				console.log(`Role '${role.roleName}' already exists`);
			}
		} catch (error) {
			console.error('Error creating default roles:', error);
		}
	}
};

export { createDefaultRoles };