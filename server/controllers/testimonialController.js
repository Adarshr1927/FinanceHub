// Testimonial Controller
// Simple read-only controller used to show testimonials on the Home page

const Testimonial = require("../models/Testimonial");

// @desc   Get all testimonials
// @route  GET /api/testimonials
const getAllTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: testimonials });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllTestimonials };
