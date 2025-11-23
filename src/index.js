import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource } from "./data-source.js";

import authRoutes from "./routes/auth.routes.js";
import organisationRoutes from "./routes/organisation.routes.js";
import employeeRoutes from "./routes/employees.routes.js";
import teamRoutes from "./routes/teams.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Init DB
AppDataSource.initialize()
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("DB Error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/organisations", organisationRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/teams", teamRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
