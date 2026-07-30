// Loan Application Routes - handles /api/loans/*

const express = require("express");
const router = express.Router();
const {
  createLoanApplication,
  getAllLoanApplications,
  trackLoanApplication,
  updateLoanApplication,
  deleteLoanApplication,
} = require("../controllers/loanController");

// Order matters here - the more specific "/track/:applicationNumber" route
// must come before the generic "/:id" route below
router.get("/track/:applicationNumber", trackLoanApplication);

router.route("/").post(createLoanApplication).get(getAllLoanApplications);

router.route("/:id").put(updateLoanApplication).delete(deleteLoanApplication);

module.exports = router;
