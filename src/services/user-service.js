import { User } from "../database/user-model.js"; // Import the User model
import { Blacklist } from "../database/blacklist-model.js";

// Create a new user
export async function createUser(body) {
	if (!body.username || !body.password || !body.email) throw new Error("Missing required fields");
	const existingUsername = await User.findOne({username: body.username});
	const existingEmail = await User.findOne({email: body.email});
	if (existingEmail) {
		const error = new Error("Email already in use");
		error.code = 'ERR_DUPLICATE_EMAIL';
		throw error;
	}
	if (existingUsername) {
		const error = new Error("Username already exists");
		error.code = 'ERR_DUPLICATE_USERNAME';
		throw error;
	}
	let user;
	try {
		user = await User.create(body);
	} catch (error) {
		if (error.code === 11000) {
			// Duplicate key error code (11000) indicates a duplicate key error
			throw new Error("Failed to create user. Username or email already exists.");
		}
		throw new Error("Failed to create user");
	}
	return user;
}

// Get a user by ID
export async function getUserById(id) {
	const user = await User.findById(id);
	if (!user) throw new Error(`User not found`);
	return user;
}

export async function getUserByUsername(username) {
	const user = await User.findOne({username: username});
	if (!user) throw new Error(`User not found`);
	return user;
}

export async function getUserByEmail(email) {
	const user = await User.findOne({email: email});
	if (!user) throw new Error(`User not found`);
	return user;
}

// User login
export async function loginUser(username, password) {
	const user = await User.findOne({username: username}).select("+password");
	if (!user) throw new Error("User not found");
	const isMatch = await user.comparePassword(password);
	if (!isMatch) throw new Error("Invalid password");
	return user;
}

export async function logoutUser(token) {
	const isBlacklisted = await Blacklist.findOne({token: token});
	if (!isBlacklisted) {
		const newBlacklist = new Blacklist({
      token: accessToken,
    });
    await newBlacklist.save();
	}
	return;
}

// Get all users
export async function getUsers() {
	const users = await User.find();
	if (users.length === 0) throw new Error("No users found");
	return users;
}

// Update a user by ID
export async function updateUser(id, body) {
	if (body.hasOwnProperty("username")) {
		if (typeof body.username === "string" && body.username.trim() === "")
			throw new Error("Required field cannot be empty");
	}
	if (body.hasOwnProperty("email")) {
		if (typeof body.email === "string" && body.email.trim() === "")
			throw new Error("Required field cannot be empty");
	}
	const user = await User.findByIdAndUpdate(id, body, { new: true });
	if (!user) throw new Error(`User not found`);
	return user;
}

export async function changePassword(id, oldPassword, newPassword) {
	if (typeof newPassword !== "string" || newPassword.trim() === "") {
		throw new Error("New password cannot be empty");
	}
	if (typeof oldPassword !== "string" || oldPassword.trim() === "") {
		throw new Error("Old password cannot be empty");
	}
	const user = await User.findById(id).select("+password");
	if (!user) throw new Error(`User not found`);
	// Verify old password before changing password
	const isMatch = await user.comparePassword(oldPassword);
	if (!isMatch) throw new Error("Invalid password");
	user.password = newPassword;
	await user.save();
	return user;
}

// Delete a user by ID
export async function deleteUser(id) {
	const user = await User.findByIdAndDelete(id);
	if (!user) throw new Error(`User not found`);
	return user;
}

