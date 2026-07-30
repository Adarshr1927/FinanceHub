// FAQ Model
// Stores Frequently Asked Questions used across multiple pages

const mongoose = require("mongoose");

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    // Which page/section this FAQ belongs to, e.g. "personal-loan", "contact"
    category: {
      type: String,
      default: "general",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Faq", faqSchema);
