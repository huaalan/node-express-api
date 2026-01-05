import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const generateToken = (user) => {
	const {password, ...payload} = user // Exclude password from token payload
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
  return token;
};

// Validate a token
const verifyToken = (req, res, next) => {
	try {
		const authToken = req.cookies.authToken;
    jwt.verify(authToken, process.env.JWT_SECRET, async (err, decoded) => {
			if (err) {
				return res.status(401)
				.json({ message: "This session has expired. Please login" });
			}
			req.user = decoded;
			next();
		});
  } catch (error) {
    res.status(403).send({ message: 'Invalid authentication token' });
  }
};

const checkRole = (role) => {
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

export { 
	generateToken, 
	verifyToken, 
	checkRole
};