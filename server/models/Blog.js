// Blog Model
// Stores finance related blog articles shown on the Blog page

const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Blog category is required"],
      trim: true,
    },
    // Short summary shown on the blog card
    summary: {
      type: String,
      required: [true, "Blog summary is required"],
    },
    // Full article content shown on the single blog page
    content: {
      type: String,
      required: [true, "Blog content is required"],
    },
    author: {
      type: String,
      default: "FinanceHub Team",
    },
    // We store a simple image URL/path instead of uploading files,
    // to keep this project beginner friendly
    coverImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Blog", blogSchema);
