const Post = require("../models/Post");
const Author = require("../models/Author");

exports.createPost = async (req, res) => {
  try {
    const { title, content, author_id } = req.body;

    const author = await Author.findByPk(author_id);
    if (!author) return res.status(400).json({ message: "Author does not exist" });

    const post = await Post.create({ title, content, author_id });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPosts = async (req, res) => {
  const posts = await Post.findAll({
    include: { model: Author, attributes: ["name", "email"] }
  });
  res.json(posts);
};

exports.getPostById = async (req, res) => {
  const post = await Post.findByPk(req.params.id, {
    include: Author
  });
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json(post);
};

exports.updatePost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });

  await post.update(req.body);
  res.json(post);
};

exports.deletePost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });

  await post.destroy();
  res.json({ message: "Post deleted" });
};
