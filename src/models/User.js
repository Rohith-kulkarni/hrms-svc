import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    email: {
      type: "varchar",
      length: 255,
      unique: true,
      nullable: false,
    },
    password_hash: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    name: {
      type: "varchar",
      length: 255,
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
      nullable: false,
    },
  },
});
