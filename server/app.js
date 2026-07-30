// This file sets up our Express application:
// middleware, routes, and error handling.
// The actual server (listening on a port) is started in server.js

const express = require("express");
const cors = require("cors");

// Import all route files
const authRoutes = require("./routes/authRoutes");
const loanRoutes = require("./routes/loanRoutes");
const eligibilityRoutes = require("./routes/eligibilityRoutes");
const blogRoutes = require("./routes/blogRoutes");
const contactRoutes = require("./routes/contactRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const faqRoutes = require("./routes/faqRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors()); // Allows our React frontend (different port) to call this API
app.use(express.json()); // Allows us to read JSON data sent in request bodies

// Simple health check route
app.get("/", (req, res) => {
  res.send("FinanceHub API is running...");
});

// Mount our routes
app.use("/api/auth", authRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/eligibility", eligibilityRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/faqs", faqRoutes);

// This must be the LAST middleware - it catches all errors passed via next(error)
app.use(errorHandler);

module.exports = app;
