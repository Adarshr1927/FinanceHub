// Contact Routes - handles /api/contact/*

const express = require("express");
const router = express.Router();
const {
  createContactMessage,
  getAllContactMessages,
} = require("../controllers/contactController");

router.route("/").post(createContactMessage).get(getAllContactMessages);

module.exports = router;
