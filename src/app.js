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

// Defining Base Path for User Routes

app.use("/api/user", userRoutes);

app.use("/api/user-role", userRoleRoutes);

const setupDefaultData = async () => {
	// Seed default roles
	await createDefaultRoles();

	// Seed default users
	await createDefaultUsers();
}

// custom 404
app.use((req, res, next) => {
  res.status(404).send("Sorry can't find that!")
})

// custom error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

connectDatabase().then(() => {
	setupDefaultData();
	app.listen(PORT, ()=> {
		console.log("App Listening on port "+PORT);
	});
});
