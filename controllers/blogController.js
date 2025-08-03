const { Blog } = require("../models/model.js");

exports.getAllBlog = async (req, res) => {
  try {
    const allBlog = await Blog.find()
      .populate("author")
      .sort({ createdAt: -1 });
    return res.status(200).json(allBlog);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: err.message });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Id is missing" });
    const findBlog = await Blog.find({author: id});
    return res.status(200).json(findBlog);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const authorId = req.query.user_id;

    console.log(req.body);
    if (!title || !content || !authorId) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    await Blog.create({ title, content, author: authorId });
    return res.status(201).json({ message: "Blog created successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.editBlog = async (req, res) => {
  console.log(req.body)
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Id is missing" });

    const { title, author, content } = req.body;
    if (!title || !author || !content) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    await Blog.findOneAndUpdate({_id: id}, req.body);
    return res.status(200).json({ message: "Blog updated successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Id is missing" });

    await Blog.findOneAndDelete({_id: id});
    return res.status(204).json({ message: "Blog updated successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
