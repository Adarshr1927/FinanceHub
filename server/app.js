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
// Allow configured frontend origins in production (comma-separated CLIENT_URL),
// or all origins when CLIENT_URL is not set.
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors(
    allowedOrigins.length > 0
      ? {
          origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
              callback(null, true);
            } else {
              callback(new Error("Not allowed by CORS"));
            }
          },
        }
      : undefined
  )
);
app.use(express.json()); // Allows us to read JSON data sent in request bodies

// Simple health check routes
app.get("/", (req, res) => {
  res.send("FinanceHub API is running...");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "financehub-api" });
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
