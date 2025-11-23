import { AppDataSource } from "../data-source.js";
import { Organisation } from "../models/Organisation.js";

export const createOrganisation = async (name) => {
  const repo = AppDataSource.getRepository(Organisation);
  const org = repo.create({ name });
  return await repo.save(org);
};

export const getAllOrganisations = async () => {
  return AppDataSource.getRepository(Organisation).find();
};

export const getOrganisationById = async (id) => {
  return AppDataSource.getRepository(Organisation).findOne({ where: { id } });
};

export const updateOrganisation = async (id, data) => {
  const repo = AppDataSource.getRepository(Organisation);
  await repo.update(id, data);
  return repo.findOne({ where: { id } });
};

export const deleteOrganisation = async (id) => {
  return AppDataSource.getRepository(Organisation).delete(id);
};
