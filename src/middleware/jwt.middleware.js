import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export function verifyAccessToken(req, res, next) {
	try {
		const accessToken = req.cookies['accessToken'];
    jwt.verify(accessToken, process.env.JWT_SECRET, async (err, decoded) => {
			if (err || !decoded) {
				return res.status(401)
				.json({ message: "Unauthorized access. Please login" });
			}
			if (decoded.expiresAt < Date.now()) {
				return res.status(401)
				.json({ message: "This session has expired. Please login" });
			}
			req.userAccess = decoded;
			next();
		});
  } catch (error) {
    res.status(403).send({ message: 'Invalid authentication token' });
  }
};

export function verifyRefreshToken(req, res, next) {
	try {
		const refreshToken = req.cookies['refreshToken'];
    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, async (err, decoded) => {
			if (err) {
				return res.status(401)
				.json({ message: "This session has expired. Please login" });
			}
			req.refreshToken = decoded;
			next();
		});
  } catch (error) {
    res.status(403).send({ message: 'Invalid authentication token' });
  }
};

export function checkRole(role) {
  return (req, res, next) => {
    // // Assuming you have a way to identify the user's role (e.g., from a user object)
    // const userRole = req.user.role; // Adjust this based on your user authentication setup

    // if (roles.indexOf(userRole) >= roles.indexOf(role)) {
    //   // User has the required role or a higher-level role
    //   next();
    // } else {
    //   // User does not have the required role
    //   res.status(403).send('Permission Denied');
    // }
  };
}