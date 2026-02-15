const Blog = require("../models/blog.model");

// CREATE BLOG
exports.createBlog = async (req, res) => {
  try {
    const { title, description, rating } = req.body;

    const imagePaths = req.files
      ? req.files.map(file => file.path)
      : [];

    const blog = await Blog.create({
      title,
      description,
      rating,
      images: imagePaths,
    });

    res.json({
      success: true,
      message: "Blog added successfully",
      data: blog,
    });

  } catch (err) {
    console.log("Create Error:", err.message);
    res.json({
      success: false,
      message: err.message,
    });
  }
};

// GET ALL BLOGS
exports.getBlog = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: blogs,
    });

  } catch (err) {
    res.json({
      success: false,
      message: err.message,
    });
  }
};

// DELETE BLOG
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    await Blog.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Blog deleted successfully",
    });

  } catch (err) {
    res.json({
      success: false,
      message: err.message,
    });
  }
};

// UPDATE BLOG
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.files && req.files.length > 0) {
      req.body.images = req.files.map(file => file.path);
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Blog updated successfully",
      data: updatedBlog,
    });

  } catch (err) {
    res.json({
      success: false,
      message: err.message,
    });
  }
};
