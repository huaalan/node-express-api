import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const roles = ['user', 'admin', 'moderator'];

const generateToken = (user) => {
	console.log("Generating token for user:", user);
	const payload = { user };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
  return token;
};

// Validate a token
const verifyToken = (req, res, next) => {
	const bearer = req.header('authorization');
	if (!bearer) return res.status(401).send({ message: 'No bearer token found' });

	const token = bearer.split(' ')[1] || '';
	
	if (!token) return res.status(401).send({ message: 'No authentication token found' });
	try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).send({ message: 'Invalid authentication token' });
  }
};

const checkRole = (role) => {
  return (req, res, next) => {
    // Assuming you have a way to identify the user's role (e.g., from a user object)
    const userRole = req.user.role; // Adjust this based on your user authentication setup

    if (roles.indexOf(userRole) >= roles.indexOf(role)) {
      // User has the required role or a higher-level role
      next();
    } else {
      // User does not have the required role
      res.status(403).send('Permission Denied');
    }
  };
}

export { generateToken, verifyToken, checkRole };