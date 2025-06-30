import dotenv from "dotenv";
dotenv.config();
import express from "express";
import bodyParser from "body-parser"; // Body Parser Middleware
import cors from "cors"; // Cross-Origin Resource Sharing Middleware
import helmet from "helmet"; // Xss Protection
import morgan from "morgan"; // Logging Middleware
import { connectDatabase } from "./database/db.js";
import userRoutes from "./routes/user-route.js";

const app = express(); // Initializing Express App

app.use(helmet());
app.use(bodyParser.json());
app.use(cors());
app.use(morgan("combined"));

connectDatabase();

const PORT = process.env.PORT;

app.use("/api/users", userRoutes);

app.listen(PORT, ()=> {
	console.log("App Listening on port "+PORT);
});
