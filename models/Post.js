const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Author = require("./Author");

const Post = sequelize.define("Post", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false }
});

Author.hasMany(Post, {
  foreignKey: "author_id",
  onDelete: "CASCADE"
});

Post.belongsTo(Author, { foreignKey: "author_id" });

module.exports = Post;
