
import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config();
export const AppDataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL,
    synchronize: true, // set false in production and use migrations
    logging: false,
    entities: ["src/entities/*.ts"],
    migrations: ["src/migrations/*.ts"],
    subscribers: ["src/subscribers/*.ts"],
});
AppDataSource.initialize()
    .then(() => {
        console.log("Connected to database successfully")
    })
    .catch((err) => {
        console.error("Server error", err)
    })
    export default AppDataSource;