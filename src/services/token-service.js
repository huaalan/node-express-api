import { RefreshToken } from "../database/refresh-token-model.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import crypto from "crypto";
import { hashToken } from "../util/auth.js";
dotenv.config();

export async function createAccessToken(userId, username) {
	// create tokens
	const accessToken = jwt.sign(
		{ _id: userId, username: username },
		process.env.JWT_SECRET,
		{ expiresIn: parseInt(process.env.JWT_EXPIRES_IN) }
	);

	return accessToken;
}

export async function createRefreshToken(userId) {
	const uuid = crypto.randomUUID();
	const refreshToken = jwt.sign(
		{ _id: userId, uuid: uuid },
		process.env.JWT_REFRESH_SECRET,
		{ expiresIn: parseInt(process.env.JWT_REFRESH_EXPIRES_IN) }
	);
	const refreshTokenDoc = new RefreshToken({
		userId: userId,
		token: refreshToken, // hashed on save
		deviceId: uuid,
		expiresAt: new Date(Date.now() + parseInt(process.env.JWT_REFRESH_EXPIRES_IN)),
	});
	await refreshTokenDoc.save();
	return refreshToken;
}

export async function rotateRefreshToken(oldToken, userId) {
	const oldTokenHash = await hashToken(oldToken);
	const refreshTokenDoc = await RefreshToken.findOne({token: oldTokenHash, userId: userId });

	if (!refreshTokenDoc) throw new Error("Refresh token not found");
	if (!refreshTokenDoc.isValid) throw new Error("Refresh token is no longer valid");
	if (refreshTokenDoc.expiresAt < new Date()) throw new Error("Refresh token has expired");

	// Invalidate old token
	refreshTokenDoc.revokedAt = new Date();
	await refreshTokenDoc.save();

	// Create new refresh token
	const newRefreshToken = await createRefreshToken(userId);
	return newRefreshToken;
}

export async function revokeRefreshToken(token, userId) {
	const refreshTokenDoc = await RefreshToken.findOne({token: token, userId: userId });
	if (!refreshTokenDoc) throw new Error("Refresh token not found");

	refreshTokenDoc.revokedAt = new Date(); // Mark as revoked
	await refreshTokenDoc.save();

	return;
}
