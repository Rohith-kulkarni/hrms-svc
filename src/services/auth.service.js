import { AppDataSource } from "../data-source.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { Organisation } from "../models/Organisation.js";

export const signupService = async ({
  name,
  email,
  password,
  organisationName,
}) => {
  const userRepo = AppDataSource.getRepository(User);
  const orgRepo = AppDataSource.getRepository(Organisation);

  const existing = await userRepo.findOne({ where: { email } });
  if (existing) throw new Error("Email already registered");

  const organisation = orgRepo.create({ name: organisationName });
  const savedOrg = await orgRepo.save(organisation);

  const hashed = await bcrypt.hash(password, 10);

  const newUser = userRepo.create({
    name,
    email,
    password_hash: hashed,
    organisation: savedOrg,
  });

  const savedUser = await userRepo.save(newUser);

  const token = jwt.sign(
    { id: savedUser.id, organisationId: savedOrg.id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { token, user: savedUser };
};

export const loginService = async ({ email, password }) => {
  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOne({
    where: { email },
    relations: ["organisation"],
  });

  if (!user) throw new Error("Invalid email");

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) throw new Error("Invalid password");

  const token = jwt.sign(
    { id: user.id, organisationId: user.organisation.id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  console.log(token);

  return { token, user };
};
