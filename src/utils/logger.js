// utils/logger.js
import { createLog } from "../services/audit.service.js";

export const logAction = async ({
  action,
  user,
  meta = {},
  organisationId = null,
}) => {
  try {
    await createLog({
      action,
      userId: user?.id,
      organisation: { id: organisationId ?? user?.organisationId },
      meta,
    });
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
};
