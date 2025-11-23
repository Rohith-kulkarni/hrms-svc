import {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../services/employees.service.js";
import { createLog } from "../services/audit.service.js";

export const create = async (req, res) => {
  try {
    const { firstName, lastName, email, phone } = req.body;
    console.log(req.body);
    const { savedEmployee } = await createEmployee({
      first_name: firstName,
      last_name: lastName,
      email: email,
      phone: phone,
      organisation: { id: req.user.organisationId },
    });

    await createLog({
      action: "employee_added",
      userId: req.user.id,
      employeeId: savedEmployee.id,
      meta: { email: req.user.email },
    });

    res.json({ employee: savedEmployee });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const employees = await getAllEmployees(req.user.organisationId);
    await createLog({
      action: "employees_fetched",
      userId: req.user.id,
      meta: { email: req.user.email },
    });
    res.json({ employees });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const emp = await getEmployeeById(req.params.id);
    await createLog({
      action: "employee_fetched",
      userId: req.user.id,
      employeeId: savedEmployee.id,
      meta: { email: req.user.email },
    });
    res.json({ employee: emp });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const emp = await updateEmployee(req.params.id, req.body);
    await createLog({
      action: "employee_updated",
      userId: req.user.id,
      employeeId: savedEmployee.id,
      meta: { email: req.user.email },
    });
    res.json({ employee: emp });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteEmployee(req.params.id);
    await createLog({
      action: "employee_deleted",
      userId: req.user.id,
      employeeId: savedEmployee.id,
      meta: { email: req.user.email },
    });
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
