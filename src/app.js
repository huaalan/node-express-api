import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors"; // Cross-Origin Resource Sharing Middleware
import helmet from "helmet"; // Xss Protection
import morgan from "morgan"; // Logging Middleware
import { connectDatabase } from "./database/db.js";
import userRoutes from "./routes/user-route.js";
import userRoleRoutes from "./routes/user-role-route.js";
import { rateLimit } from "express-rate-limit";
import { createDefaultUsers } from "./util/seedUsers.js";
import { createDefaultRoles } from "./util/seedRoles.js";

const app = express(); // Initializing Express App

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.disable('x-powered-by')


// Rate Limiting Middleware
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
	standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

app.use(limiter);

const PORT = parseInt(process.env.PORT);

// // This route doesn't need authentication
// app.get('/api/public', function(req, res) {
// 	res.json({
// message: 'Hello from a public endpoint! You don\'t need to be authenticated to see this.'
// 	});
// });

// // This route needs authentication
// app.get('/api/private', checkJwt, function(req, res) {
// 	res.json({
// message: 'Hello from a private endpoint! You need to be authenticated to see this.'
// 	});
// });

// const checkScopes = requiredScopes('read:messages');

// app.get('/api/private-scoped', checkJwt, checkScopes, function(req, res) {
// 	res.json({
// message: 'Hello from a private endpoint! You need to be authenticated and have a scope of read:messages to see this.'
// 	});
// });


// Defining Base Path for User Routes

app.use("/api/user", userRoutes);

app.use("/api/user-role", userRoleRoutes);

const setupDefaultData = async () => {
	// Seed default roles
	await createDefaultRoles();

	// Seed default users
	await createDefaultUsers();
}

connectDatabase().then(() => {
	setupDefaultData();
	app.listen(PORT, ()=> {
		console.log("App Listening on port "+PORT);
	});
});
