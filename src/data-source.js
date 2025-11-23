import { DataSource } from "typeorm";
import "reflect-metadata";
import dotenv from "dotenv";
dotenv.config();

import { Organisation } from "./models/Organisation.js";
import { User } from "./models/User.js";
import { Employee } from "./models/Employee.js";
import { Team } from "./models/Team.js";
import { Log } from "./models/Log.js";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: true,
  logging: false,
  entities: [Organisation, User, Employee, Team, Log],
});
