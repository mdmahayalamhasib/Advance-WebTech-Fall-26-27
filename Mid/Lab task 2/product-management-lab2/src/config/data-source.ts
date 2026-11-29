import { DataSource } from "typeorm";
import { dataSourceOptions } from "./database.config";

// Used by the TypeORM CLI (migration:generate / migration:run / migration:show)
export default new DataSource(dataSourceOptions);
