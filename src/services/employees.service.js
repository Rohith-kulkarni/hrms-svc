import { AppDataSource } from "../data-source.js";
import { Employee } from "../models/Employee.js";

export const createEmployee = async (data) => {
  console.log(data);
  const repo = AppDataSource.getRepository("Employee");
  const emp = repo.create(data);
  const savedEmployee = await repo.save(emp);
  return { savedEmployee };
};

export const getAllEmployees = async (organisationId) => {
  const repo = AppDataSource.getRepository("Employee");
  return repo.find({
    where: { organisation: { id: organisationId } },
    relations: ["teams"],
  });
};

export const getEmployeeById = async (id) => {
  return AppDataSource.getRepository("Employee").findOne({
    where: { id },
    relations: ["teams"],
  });
};

export const updateEmployee = async (id, data) => {
  const repo = AppDataSource.getRepository("Employee");
  await repo.update(id, data);
  return repo.findOne({ where: { id } });
};

export const deleteEmployee = async (id) => {
  return AppDataSource.getRepository("Employee").delete(id);
};
