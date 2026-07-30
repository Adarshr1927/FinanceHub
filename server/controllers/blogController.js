// Blog Controller
// Handles full CRUD operations for finance blogs

const Blog = require("../models/Blog");

// @desc   Get all blogs (supports simple search using query string)
// @route  GET /api/blogs?search=loan
const getAllBlogs = async (req, res, next) => {
  try {
    const { search, category } = req.query;

    // Build a dynamic filter object based on the query params provided
    const filter = {};

    if (search) {
      // Search inside title or summary (case-insensitive)
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { summary: { $regex: search, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    const blogs = await Blog.find(filter).sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    next(error);
  }
};

// @desc   Get a single blog by its id
// @route  GET /api/blogs/:id
const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error("Blog not found");
    }

    res.status(200).json({ success: true, data: blog });
  } catch (error) {
    next(error);
  }
};

// @desc   Create a new blog
// @route  POST /api/blogs
const createBlog = async (req, res, next) => {
  try {
    const { title, category, summary, content, author, coverImage } = req.body;

    if (!title || !category || !summary || !content) {
      res.status(400);
      throw new Error("Please fill in all required fields");
    }

    const newBlog = await Blog.create({
      title,
      category,
      summary,
      content,
      author,
      coverImage,
    });

    res.status(201).json({ success: true, data: newBlog });
  } catch (error) {
    next(error);
  }
};

// @desc   Update an existing blog
// @route  PUT /api/blogs/:id
const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error("Blog not found");
    }

    const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: updatedBlog });
  } catch (error) {
    next(error);
  }
};

// @desc   Delete a blog
// @route  DELETE /api/blogs/:id
const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error("Blog not found");
    }

    await blog.deleteOne();

    res.status(200).json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
