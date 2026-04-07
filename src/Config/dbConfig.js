const {Sequelize} = require("sequelize");
require("dotenv").config();

console.log("ENV CHECK:", process.env.DATABASE_URL);
const db = new Sequelize(process.env.DATABASE_URL , {
    dialect : "postgres",
    logging : false,
});

module.exports = db;
