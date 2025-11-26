import { User } from "../database/user-model.js";
const { CLIENT_DEFAULT_PASSWORD } = process.env;

const defaultAdmin = {
	email: "admin@local.com",
	username: "admin",
	role: "admin"
}

const createDefaultUsers = async () => {
	try {
		const existingAdmin = await User.findOne({ role: 'admin' });
		if (!existingAdmin) {
			const adminUser = new User({
				...defaultAdmin,
				password: CLIENT_DEFAULT_PASSWORD || 'Admin@123'
			});
			await adminUser.save();
			console.log('Default admin user created');
		} else {
			console.log('Admin user already exists');
		}
	} catch (error) {
		console.error('Error creating default users:', error);
	}
};

export { createDefaultUsers };