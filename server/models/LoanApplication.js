// Loan Application Model
// Stores every loan application submitted through the "Apply Now" form

const mongoose = require("mongoose");

const loanApplicationSchema = new mongoose.Schema(
  {
    // Links the application to a registered user when submitted while authenticated
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    // A human friendly application number, e.g. FH2026001
    // Users use this number on the Loan Tracker page
    applicationNumber: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    dateOfBirth: {
      type: Date,
      required: [true, "Date of birth is required"],
    },
    occupation: {
      type: String,
      required: [true, "Occupation is required"],
    },
    monthlyIncome: {
      type: Number,
      required: [true, "Monthly income is required"],
      min: [0, "Monthly income cannot be negative"],
    },
    loanAmount: {
      type: Number,
      required: [true, "Loan amount is required"],
      min: [1000, "Loan amount must be at least 1000"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
    },
    // Status moves through this journey as the loan is processed
    status: {
      type: String,
      enum: ["Submitted", "Under Verification", "Approved", "Rejected", "Disbursed"],
      default: "Submitted",
    },
    // Set automatically by the decision engine (see utils/decisionEngine.js)
    // right after the application is created - explains WHY the status was set,
    // not just what it is. Not user-editable.
    decisionReason: {
      type: String,
      default: "",
    },
    // Estimated monthly EMI at the time of decisioning, based on the
    // requested loan amount and standard default rate/tenure
    estimatedEmi: {
      type: Number,
      default: 0,
    },
    // Transparency figures set alongside estimatedEmi (see decisionEngine.js) -
    // total interest and total amount payable over the full default tenure,
    // so applicants see the full cost of the loan up front, not just the EMI.
    totalInterest: {
      type: Number,
      default: 0,
    },
    totalRepayment: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("LoanApplication", loanApplicationSchema);
