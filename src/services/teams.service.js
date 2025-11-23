import { AppDataSource } from "../data-source.js";

// CREATE TEAM
export const createTeam = async (data) => {
  const repo = AppDataSource.getRepository("Team");
  const team = repo.create(data);
  return await repo.save(team);
};

// GET ALL TEAMS (per organisation)
export const getAllTeams = async (organisationId) => {
  const repo = AppDataSource.getRepository("Team");
  return repo.find({
    where: { organisation: { id: organisationId } },
    relations: ["employees"],
  });
};

// UPDATE TEAM
export const updateTeam = async (id, data) => {
  const repo = AppDataSource.getRepository("Team");
  await repo.update(id, data);
  return repo.findOne({
    where: { id },
    relations: ["employees"],
  });
};

// DELETE TEAM
export const deleteTeam = async (id) => {
  return AppDataSource.getRepository("Team").delete(id);
};

// ASSIGN employees → team
export const assignEmployees = async (teamId, employeeIds) => {
  const teamRepo = AppDataSource.getRepository("Team");
  const empRepo = AppDataSource.getRepository("Employee");

  const team = await teamRepo.findOne({
    where: { id: teamId },
    relations: ["employees"],
  });

  if (!team) return null;

  // Get employees
  const employees = await empRepo.findByIds(employeeIds);

  // Push unique employees
  employees.forEach((emp) => {
    if (!team.employees.find((e) => e.id === emp.id)) {
      team.employees.push(emp);
    }
  });

  return teamRepo.save(team);
};

// UNASSIGN employees ← team
export const unassignEmployees = async (teamId, employeeIds) => {
  const teamRepo = AppDataSource.getRepository("Team");

  const team = await teamRepo.findOne({
    where: { id: teamId },
    relations: ["employees"],
  });

  if (!team) return null;

  team.employees = team.employees.filter((e) => !employeeIds.includes(e.id));

  return teamRepo.save(team);
};
