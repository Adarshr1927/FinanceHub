// Loan Application Controller
// Handles creating, reading, updating and deleting loan applications

const LoanApplication = require("../models/LoanApplication");
const generateApplicationNumber = require("../utils/generateApplicationNumber");
const { evaluateLoanApplication } = require("../utils/decisionEngine");

// @desc   Submit a new loan application
// @route  POST /api/loans
const createLoanApplication = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      phone,
      dateOfBirth,
      occupation,
      monthlyIncome,
      loanAmount,
      address,
    } = req.body;

    // Simple required field validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !dateOfBirth ||
      !occupation ||
      !monthlyIncome ||
      !loanAmount ||
      !address
    ) {
      res.status(400);
      throw new Error("Please fill in all required fields");
    }

    // Keep generating a number until we find one that is not already used
    let applicationNumber = generateApplicationNumber();
    let existing = await LoanApplication.findOne({ applicationNumber });
    while (existing) {
      applicationNumber = generateApplicationNumber();
      existing = await LoanApplication.findOne({ applicationNumber });
    }

    // Run the application through the automated decision engine before saving,
    // instead of leaving every application sitting at "Submitted" until a
    // human looks at it. See utils/decisionEngine.js for the actual rules.
    const { decision, reason, emi, totalInterest, totalRepayment } = evaluateLoanApplication({
      dateOfBirth,
      monthlyIncome,
      loanAmount,
    });

    const newApplication = await LoanApplication.create({
      user: req.user ? req.user._id : null,
      applicationNumber,
      fullName,
      email,
      phone,
      dateOfBirth,
      occupation,
      monthlyIncome,
      loanAmount,
      address,
      status: decision, // "Approved" | "Rejected" | "Under Verification"
      decisionReason: reason,
      estimatedEmi: emi,
      totalInterest,
      totalRepayment,
    });

    res.status(201).json({
      success: true,
      message: "Loan application submitted successfully",
      data: newApplication,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get loan applications for the currently authenticated user
// @route  GET /api/loans/my
const getMyLoanApplications = async (req, res, next) => {
  try {
    const applications = await LoanApplication.find({
      $or: [{ user: req.user._id }, { email: req.user.email }],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all loan applications (used by admin views)
// @route  GET /api/loans
const getAllLoanApplications = async (req, res, next) => {
  try {
    const applications = await LoanApplication.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: applications.length, data: applications });
  } catch (error) {
    next(error);
  }
};

// @desc   Track a loan application by its application number
// @route  GET /api/loans/track/:applicationNumber
const trackLoanApplication = async (req, res, next) => {
  try {
    const { applicationNumber } = req.params;

    const application = await LoanApplication.findOne({ applicationNumber });

    if (!application) {
      res.status(404);
      throw new Error("No application found with this application number");
    }

    res.status(200).json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

// @desc   Update a loan application (e.g. change status)
// @route  PUT /api/loans/:id
const updateLoanApplication = async (req, res, next) => {
  try {
    const application = await LoanApplication.findById(req.params.id);

    if (!application) {
      res.status(404);
      throw new Error("Loan application not found");
    }

    const updatedApplication = await LoanApplication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, data: updatedApplication });
  } catch (error) {
    next(error);
  }
};

// @desc   Delete a loan application
// @route  DELETE /api/loans/:id
const deleteLoanApplication = async (req, res, next) => {
  try {
    const application = await LoanApplication.findById(req.params.id);

    if (!application) {
      res.status(404);
      throw new Error("Loan application not found");
    }

    await application.deleteOne();

    res.status(200).json({ success: true, message: "Loan application deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createLoanApplication,
  getMyLoanApplications,
  getAllLoanApplications,
  trackLoanApplication,
  updateLoanApplication,
  deleteLoanApplication,
};
