import { AppDataSource } from "../data-source.js";
import { createLog } from "../services/audit.service.js";
import {
  createOrganisation,
  getAllOrganisations,
  getOrganisationById,
  updateOrganisation,
  deleteOrganisation,
} from "../services/organisation.service.js";

export const create = async (req, res) => {
  try {
    const org = await createOrganisation(req.body.name);
    await createLog({
      action: "organisation_created",
      userId: req.user.id,
      meta: { name: org.name },
    });
    res.json({ organisation: org });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const organisations = await getAllOrganisations();
    await createLog({
      action: "organisation_list_viewed",
      userId: req.user.id,
      meta: {},
    });
    res.json({ organisations });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getMyOwnOrganisation = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const org = await AppDataSource.getRepository("Organisation").findOne({
      where: { id },
    });

    if (!org) return res.status(404).json({ error: "Organisation not found" });

    await createLog({
      action: "organisation_viewed",
      userId: req.user.id,
      meta: { organisationId: id },
    });

    res.json({ organisation: org });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const org = await updateOrganisation(req.params.id, req.body);
    await createLog({
      action: "organisation_updated",
      userId: req.user.id,
      meta: { organisationId: req.params.id },
    });
    res.json({ organisation: org });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteOrganisation(req.params.id);
    await createLog({
      action: "organisation_deleted",
      userId: req.user.id,
      meta: { organisationId: req.params.id },
    });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getMyOrganisation = async (req, res) => {
  try {
    const orgRepo = AppDataSource.getRepository(Organisation);

    const organisation = await orgRepo.findOne({
      where: { id: req.user.organisationId },
      relations: ["employees", "teams"],
    });

    if (!organisation) {
      return res.status(404).json({ error: "Organisation not found" });
    }

    await createLog({
      action: "my_organisation_viewed",
      userId: req.user.id,
      meta: { organisationId: req.user.organisationId },
    });

    res.json({
      id: organisation.id,
      name: organisation.name,
      employeesCount: organisation.employees?.length || 0,
      teamsCount: organisation.teams?.length || 0,
      createdAt: organisation.created_at,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
