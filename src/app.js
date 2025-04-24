import dotenv from "dotenv";
dotenv.config();
import express from "express"; 
import bodyParser from "body-parser"; 
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDatabase } from "./database/db.js";
import routes from "./controllers/user-route.js";

const app = express(); // Initializing Express App

app.use(helmet());
app.use(bodyParser.json());
app.use(cors());
app.use(morgan("combined"));

connectDatabase();

const PORT = process.env.PORT;

app.use("/", routes);

app.listen(PORT, ()=> {
	console.log("App Listening on port "+PORT);
});
