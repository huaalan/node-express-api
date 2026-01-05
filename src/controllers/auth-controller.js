import * as userService from "../services/user-service.js";
import { validationResult } from "express-validator";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import { createAccessToken, createRefreshToken, revokeRefreshToken } from "../services/token-service.js";

// Create a new user
export async function registerUser(req, res) {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { firstName, lastName, birthdate, gender, email, username, password, role } = req.body;
	try {
		const user = await userService.createUser({
			firstName,
			lastName,
			birthdate,
			gender,
			email,
			username,
			password,
			role,
		});
		res.json({
			_id: user._id,
			username: user.username,
			message: "User registered successfully"
		});
	} catch (error) {
		if (error.code === 'ERR_DUPLICATE_EMAIL' || error.code === 'ERR_DUPLICATE_USERNAME') {
			return res.status(409).json({ message: "Email or username already in use", code: error.code });
		}
		console.error("Error in signup controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// User login
export async function loginUser(req, res) {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { username, password } = req.body;
	if (!username || !password) return res.status(401).send({ message: "Username and password are required" });
	try {
		// get user from db with login info
		const user = await userService.loginUser(username, password);

		// generate tokens and set cookies
		const accessToken = await createAccessToken(user._id, username);
		const refreshToken = await createRefreshToken(user._id);
		
		// send tokens to client in httpOnly cookies
		res.cookie("accessToken", accessToken, {
			maxAge: 24 * 60 * 60 * 1000,
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "Strict",
		});
		res.cookie("refreshToken", refreshToken, {
			maxAge: 7 * 24 * 60 * 60 * 1000,
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "Strict",
		});

		// respond with user info
		res.json({
			_id: user._id,
			username: user.username,
			message: "Login successful" 
		});
	} catch (error) {
		console.error("Error in login controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Refresh token
export async function rotateRefreshToken(req, res) {
	try {
		const refreshToken = req.cookies['refreshToken'];
		if (!refreshToken) return res.status(401).json({ message: "Refresh token not provided" });

		// decoded from verifyRefreshToken middleware
		const userId = req.refreshToken._id;

		const newRefreshToken = await rotateRefreshToken(refreshToken, userId);

		// Generate new access token
		const newAccessToken = jwt.sign(
			{ _id: userId },
			process.env.JWT_SECRET,
			{ expiresIn: parseInt(process.env.JWT_EXPIRES_IN) }
		);

		// Send new access token in cookie
		res.cookie("accessToken", newAccessToken, {
			maxAge: 24 * 60 * 60 * 1000,
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "Strict",
		});

		// Send new refresh token in cookie
		res.cookie("refreshToken", newRefreshToken, {
			maxAge: 7 * 24 * 60 * 60 * 1000,
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "Strict",
		});

		res.json({ message: "Access token refreshed successfully" });
	} catch (error) {
		console.error("Error in refresh token controller", error);
		res.status(401).json({ message: "Invalid or expired refresh token" });
	}
};

// User logout
export async function logoutUser(req, res) {
	try {
		const refreshToken = req.cookies['refreshToken'];
		if (refreshToken) {
			await revokeRefreshToken(refreshToken, req.refreshToken._id);
		}
		res.clearCookie('refreshToken');
    res.json({ 
			message: 'You are logged out!' 
		});
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: 'Internal Server Error',
    });
  }
};

export async function refreshToken(req, res) {
	// Get userId from the refreshTokenValidation middleware
	// Get the refresh token from cookies
	// Check if the refresh token has been revoked
	// Check if the refresh token in the database matches the one from the client
	// Generate a new access token
	// Send the new access token in the response
};