// Contact Controller
// Handles messages submitted through the Contact Us page

const ContactMessage = require("../models/ContactMessage");

// @desc   Submit a new contact message
// @route  POST /api/contact
const createContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400);
      throw new Error("Please fill in all fields");
    }

    const newMessage = await ContactMessage.create({ name, email, subject, message });

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully",
      data: newMessage,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all contact messages (for admin use)
// @route  GET /api/contact
const getAllContactMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    next(error);
  }
};

module.exports = { createContactMessage, getAllContactMessages };
