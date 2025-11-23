import {
  createTeam,
  getAllTeams,
  updateTeam,
  deleteTeam,
  assignEmployees,
  unassignEmployees,
} from "../services/teams.service.js";
import { createLog } from "../services/audit.service.js";

export const create = async (req, res) => {
  try {
    const team = await createTeam({
      ...req.body,
      organisation: { id: req.user.organisationId },
    });
    await createLog({
      action: "team_created",
      userId: req.user.id,
      organisationId: req.user.organisationId,
      meta: { teamId: team.id, name: team.name },
    });
    res.json({ team });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const teams = await getAllTeams(req.user.organisationId);
    await createLog({
      action: "team_list_viewed",
      userId: req.user.id,
      organisationId: req.user.organisationId,
      meta: {},
    });
    res.json({ teams });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const team = await updateTeam(req.params.id, req.body);
    await createLog({
      action: "team_updated",
      userId: req.user.id,
      organisationId: req.user.organisationId,
      meta: { teamId: req.params.id },
    });
    res.json({ team });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteTeam(req.params.id);
    await createLog({
      action: "team_deleted",
      userId: req.user.id,
      organisationId: req.user.organisationId,
      meta: { teamId: req.params.id },
    });
    res.json({ message: "Team deleted" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const assign = async (req, res) => {
  try {
    const { employeeId, employeeIds } = req.body;

    const ids = employeeIds ?? (employeeId ? [employeeId] : []);

    if (!Array.isArray(ids) || ids.length === 0)
      return res
        .status(400)
        .json({ error: "Provide employeeId or employeeIds" });

    const updatedTeam = await assignEmployees(req.params.teamId, ids);

    if (!updatedTeam)
      return res.status(404).json({ error: "Team or employees not found" });
    await createLog({
      action: "employees_assigned_to_team",
      userId: req.user.id,
      organisationId: req.user.organisationId,
      meta: { teamId: req.params.teamId, employeeIds: ids },
    });

    res.json({ team: updatedTeam });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const unassign = async (req, res) => {
  try {
    const { employeeId, employeeIds } = req.body;

    const ids = employeeIds ?? (employeeId ? [employeeId] : []);

    if (!Array.isArray(ids) || ids.length === 0)
      return res
        .status(400)
        .json({ error: "Provide employeeId or employeeIds" });

    const updatedTeam = await unassignEmployees(req.params.teamId, ids);

    if (!updatedTeam) return res.status(404).json({ error: "Team not found" });
    await createLog({
      action: "employees_unassigned_from_team",
      userId: req.user.id,
      organisationId: req.user.organisationId,
      meta: { teamId: req.params.teamId, employeeIds: ids },
    });
    res.json({ team: updatedTeam });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
