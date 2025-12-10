const Author = require("../models/Author");
const Post = require("../models/Post");

exports.createAuthor = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res.status(400).json({ message: "Name and Email required" });

    const author = await Author.create({ name, email });
    res.status(201).json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAuthors = async (req, res) => {
  const authors = await Author.findAll();
  res.json(authors);
};

exports.getAuthorById = async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).json({ message: "Not found" });
  res.json(author);
};

exports.updateAuthor = async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).json({ message: "Not found" });

  await author.update(req.body);
  res.json(author);
};

exports.deleteAuthor = async (req, res) => {
  const author = await Author.findByPk(req.params.id);
  if (!author) return res.status(404).json({ message: "Not found" });

  await author.destroy();
  res.json({ message: "Author deleted" });
};
