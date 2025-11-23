import { AppDataSource } from "../data-source.js";
import { Log } from "../models/Log.js";

export const createLog = async (data) => {
  const repo = AppDataSource.getRepository(Log);
  const log = repo.create(data);
  return await repo.save(log);
};
