// FAQ Controller
// Simple read-only controller used to show FAQs across the site

const Faq = require("../models/Faq");

// @desc   Get all FAQs, optionally filtered by category
// @route  GET /api/faqs?category=personal-loan
const getAllFaqs = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};

    const faqs = await Faq.find(filter);
    res.status(200).json({ success: true, data: faqs });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllFaqs };
