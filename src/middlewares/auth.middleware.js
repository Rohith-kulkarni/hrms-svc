import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source.js";
import { User } from "../models/User.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer "))
      return res.status(401).json({ error: "No token provided" });

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await AppDataSource.getRepository(User).findOne({
      where: { id: decoded.id },
      relations: ["organisation"],
    });
    console.log("AUTH HEADER:", req.headers.authorization);
    if (!user) return res.status(401).json({ error: "Invalid user" });
    req.user = {
      id: user.id,
      email: user.email,
      organisationId: user.organisation.id,
    };

    next();
  } catch (e) {
    res.status(401).json({ error: "Unauthorized" });
  }
};
