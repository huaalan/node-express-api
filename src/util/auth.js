import bcrypt from 'bcrypt';

export async function hashToken(token) {
	const salt = await bcrypt.genSalt(10);
	return await bcrypt.hash(token, salt);
}

export async function hashPassword(password) {
	const salt = await bcrypt.genSalt(10);
	return await bcrypt.hash(password, salt);
}

export async function compareToken(providedToken, storedHashedToken) {
	return await bcrypt.compare(providedToken, storedHashedToken);
}

export async function comparePassword(providedPassword, storedHashedPassword) {
	return await bcrypt.compare(providedPassword, storedHashedPassword);
}