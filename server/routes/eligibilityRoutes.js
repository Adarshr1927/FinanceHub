// Eligibility Routes - handles /api/eligibility

const express = require("express");
const router = express.Router();
const { checkEligibility } = require("../controllers/eligibilityController");

router.route("/").post(checkEligibility);

module.exports = router;
