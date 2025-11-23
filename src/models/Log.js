import { EntitySchema } from "typeorm";

export const Log = new EntitySchema({
  name: "Log",
  tableName: "logs",
  columns: {
    id: { primary: true, type: "int", generated: true },
    action: { type: "varchar", length: 255 },
    meta: { type: "jsonb", nullable: true },
    timestamp: {
      type: "timestamp",
      default: () => "CURRENT_TIMESTAMP",
    },
  },
  relations: {
    organisation: {
      type: "many-to-one",
      target: "Organisation",
      joinColumn: { name: "organisation_id" },
      nullable: true,
    },
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
      nullable: true,
    },
  },
});
