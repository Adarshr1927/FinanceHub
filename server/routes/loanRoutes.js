// Loan Application Routes - handles /api/loans/*

const express = require("express");
const router = express.Router();
const {
  createLoanApplication,
  getMyLoanApplications,
  getAllLoanApplications,
  trackLoanApplication,
  updateLoanApplication,
  deleteLoanApplication,
} = require("../controllers/loanController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");

// Specific routes must come before the generic "/:id" route below
router.get("/my", protect, getMyLoanApplications);
router.get("/track/:applicationNumber", trackLoanApplication);

router
  .route("/")
  .post(optionalAuth, createLoanApplication)
  .get(protect, getAllLoanApplications);

router
  .route("/:id")
  .put(protect, updateLoanApplication)
  .delete(protect, deleteLoanApplication);

module.exports = router;
