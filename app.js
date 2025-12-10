const express = require("express");
const sequelize = require("./config/db");
require("./models/Author");
require("./models/Post");

const authorRoutes = require("./routes/authorRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();
app.use(express.json());

app.use("/authors", authorRoutes);
app.use("/posts", postRoutes);

sequelize.sync().then(() => {
  console.log("Database synced");
  app.listen(3000, () => console.log("Server running on port 3000"));
});
