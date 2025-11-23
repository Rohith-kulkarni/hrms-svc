import { EntitySchema } from "typeorm";

export const Employee = new EntitySchema({
  name: "Employee",
  tableName: "employees",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    first_name: { type: "varchar", length: 100 },
    last_name: { type: "varchar", length: 100 },
    email: { type: "varchar", length: 255 },
    phone: { type: "varchar", length: 50 },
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

    teams: {
      type: "many-to-many",
      target: "Team",
      inverseSide: "employees",
      joinTable: {
        name: "employee_teams",
        joinColumn: { name: "employee_id" },
        inverseJoinColumn: { name: "team_id" },
      },
    },
  },
});
