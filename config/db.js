const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("blogdb", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false, // optional
});

module.exports = sequelize;
