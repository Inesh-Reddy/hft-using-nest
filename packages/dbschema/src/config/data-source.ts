import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: "postgres://postgres:postgres@localhost:15432/trading",
  migrations: [__dirname + "/../migrations/*.{ts,js}"],
  entities: [__dirname + "/../entities/*.{ts,js}"],
  synchronize: false,
});
