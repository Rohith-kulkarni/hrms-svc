import { EntitySchema } from "typeorm";

export const Organisation = new EntitySchema({
  name: "Organisation",
  tableName: "organisations",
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
    created_at: {
      type: "timestamp",
      default: () => "CURRENT_TIMESTAMP",
    },
  },
  relations: {
    users: {
      type: "one-to-many",
      target: "User",
      inverseSide: "organisation",
    },
    employees: {
      type: "one-to-many",
      target: "Employee",
      inverseSide: "organisation",
    },
    teams: {
      type: "one-to-many",
      target: "Team",
      inverseSide: "organisation",
    },
  },
});
