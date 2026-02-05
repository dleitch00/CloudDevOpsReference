import {DataSource} from "typeorm";
import {Product} from "./entities/Product.js";
import {Customer} from "./entities/Customer.js";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "127.0.0.1", //127.0.0.1
    port: 3306,
    username: "dleitch00",
    password: "IT243Pwd!",
    database: "SaleCo",
    synchronize: true, // set to false in production
    logging: true,
    entities: [Product, Customer],
    subscribers: [],
    migrations: []
});

