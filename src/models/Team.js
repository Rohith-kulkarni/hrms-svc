import { EntitySchema } from "typeorm";

export const Team = new EntitySchema({
  name: "Team",
  tableName: "teams",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    description: {
      type: "text",
      nullable: true,
    },
    created_at: {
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

    employees: {
      type: "many-to-many",
      target: "Employee",
      inverseSide: "teams",
    },
  },
});
