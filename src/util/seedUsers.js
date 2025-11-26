import { User } from "../database/user-model.js";
import dotenv from "dotenv";
dotenv.config();


const defaultAdmin = {
	email: "admin@local.com",
	username: "admin",
	role: "admin"
}

const createDefaultUsers = async () => {
	try {
		const existingAdmin = await User.findOne({ role: 'admin' });
		if (!existingAdmin) {
			const password = process.env.CLIENT_ADMIN_PASSWORD || 'Admin@123';
			const adminUser = new User({
				...defaultAdmin,
				password: password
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