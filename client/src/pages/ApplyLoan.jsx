import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Modal from "../components/Modal.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";
import "../css/ApplyLoan.css";
import "../css/PageHeader.css";

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  occupation: "",
  monthlyIncome: "",
  loanAmount: "",
  address: "",
};

const getNextStepsMessage = (status) => {
  switch (status) {
    case "Approved":
      return "Please contact our customer support team to complete KYC verification and proceed to disbursal.";
    case "Under Verification":
      return "Your application needs a closer review from our underwriting team. We will update you within 1–2 business days.";
    case "Rejected":
      return "Your application did not meet the automated eligibility thresholds at this time. Review the requirements on the Personal Loan page before re-applying.";
    default:
      return "";
  }
};

const ApplyLoan = () => {
  const { user, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [applicationNumber, setApplicationNumber] = useState("");
  const [decisionResult, setDecisionResult] = useState(null);

  // Prefill contact details when user is signed in via JWT
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.fullName || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Enter a valid email address";
    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = "Enter a valid 10-digit phone number";

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required";
    } else {
      const age = new Date().getFullYear() - new Date(formData.dateOfBirth).getFullYear();
      if (age < 21) newErrors.dateOfBirth = "You must be at least 21 years old to apply";
    }

    if (!formData.occupation.trim()) newErrors.occupation = "Occupation is required";

    if (!formData.monthlyIncome || Number(formData.monthlyIncome) < 15000) {
      newErrors.monthlyIncome = "Monthly income must be at least ₹15,000";
    }

    if (!formData.loanAmount || Number(formData.loanAmount) < 10000) {
      newErrors.loanAmount = "Loan amount must be at least ₹10,000";
    }

    if (!formData.address.trim()) newErrors.address = "Address is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const response = await api.post("/loans", formData);
      const application = response.data.data;
      setApplicationNumber(application.applicationNumber);
      setDecisionResult({
        status: application.status,
        reason: application.decisionReason,
        emi: application.estimatedEmi,
        totalInterest: application.totalInterest,
        totalRepayment: application.totalRepayment,
      });
      setShowSuccessModal(true);
      setFormData({
        ...initialFormState,
        fullName: user?.fullName || "",
        email: user?.email || "",
        phone: user?.phone || "",
      });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "Something went wrong while submitting your application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">Digital Application</span>
          <h1>Apply for a Personal Loan</h1>
          <p>Submit your details to receive an instant automated decision and EMI breakdown.</p>
        </div>
      </section>

      <section className="section">
        <div className="container apply-layout">
          <form className="apply-loan-form" onSubmit={handleSubmit}>
            {isAuthenticated ? (
              <div className="alert-banner alert-info">
                Signed in as <strong>{user?.fullName}</strong>. This application will be saved to
                your <Link to="/dashboard" style={{ textDecoration: "underline" }}>Dashboard</Link>.
              </div>
            ) : (
              <div className="alert-banner alert-info">
                Want to save applications to your account?{" "}
                <Link to="/login" style={{ fontWeight: 700, textDecoration: "underline" }}>
                  Sign in
                </Link>{" "}
                or continue as a guest below.
              </div>
            )}

            {submitError && <div className="alert-banner alert-error">{submitError}</div>}

            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
                {errors.dateOfBirth && <span className="error-text">{errors.dateOfBirth}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Occupation</label>
                <select name="occupation" value={formData.occupation} onChange={handleChange}>
                  <option value="">Select occupation</option>
                  <option value="Salaried">Salaried</option>
                  <option value="Self Employed">Self Employed</option>
                  <option value="Business Owner">Business Owner</option>
                </select>
                {errors.occupation && <span className="error-text">{errors.occupation}</span>}
              </div>

              <div className="form-group">
                <label>Monthly Income (₹)</label>
                <input
                  type="number"
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  placeholder="e.g. 45000"
                />
                {errors.monthlyIncome && <span className="error-text">{errors.monthlyIncome}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Loan Amount Required (₹)</label>
              <input
                type="number"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                placeholder="e.g. 300000"
              />
              {errors.loanAmount && <span className="error-text">{errors.loanAmount}</span>}
            </div>

            <div className="form-group">
              <label>Residential Address</label>
              <textarea
                name="address"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street, city, state, PIN code"
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <button type="submit" className="btn-primary apply-submit-btn" disabled={submitting}>
              {submitting ? "Evaluating application..." : "Submit Loan Application"}
            </button>
          </form>

          <aside className="apply-sidebar">
            <div className="apply-sidebar-card">
              <h3>Before you apply</h3>
              <ul className="apply-checklist">
                <li>
                  <CheckCircleOutlineIcon fontSize="small" />
                  <span>Age between 21 and 58 years</span>
                </li>
                <li>
                  <CheckCircleOutlineIcon fontSize="small" />
                  <span>Minimum monthly income of ₹15,000</span>
                </li>
                <li>
                  <CheckCircleOutlineIcon fontSize="small" />
                  <span>Loan amount from ₹10,000 to ₹25,00,000</span>
                </li>
                <li>
                  <CheckCircleOutlineIcon fontSize="small" />
                  <span>Instant decision with full EMI transparency</span>
                </li>
              </ul>

              <div className="apply-sidebar-links">
                <Link to="/eligibility-calculator" className="btn-outline" style={{ width: "100%" }}>
                  Check Eligibility First
                </Link>
                <Link to="/emi-calculator" className="btn-ghost" style={{ width: "100%" }}>
                  Open EMI Calculator
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Application Decision"
      >
        <p>Your loan application has been processed.</p>
        <p className="modal-app-number">
          Application Number: <strong className="app-number-mono">{applicationNumber}</strong>
        </p>

        {decisionResult && (
          <div
            className={`decision-result decision-${decisionResult.status
              .replace(/\s+/g, "-")
              .toLowerCase()}`}
          >
            <p className="decision-status">
              Status: <strong>{decisionResult.status}</strong>
            </p>
            <p className="decision-reason">{decisionResult.reason}</p>
            {decisionResult.emi > 0 && (
              <p className="decision-emi tabular-nums">
                Estimated Monthly EMI: <strong>₹ {decisionResult.emi.toLocaleString("en-IN")}</strong>
              </p>
            )}
            {decisionResult.totalInterest > 0 && (
              <p className="decision-emi tabular-nums">
                Total Interest Payable:{" "}
                <strong>₹ {decisionResult.totalInterest.toLocaleString("en-IN")}</strong>
              </p>
            )}
            {decisionResult.totalRepayment > 0 && (
              <p className="decision-emi tabular-nums">
                Total Amount Repayable:{" "}
                <strong>₹ {decisionResult.totalRepayment.toLocaleString("en-IN")}</strong>
              </p>
            )}
            <p className="decision-next-steps">{getNextStepsMessage(decisionResult.status)}</p>
          </div>
        )}

        <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
          <Link
            to={`/loan-tracker?id=${encodeURIComponent(applicationNumber)}`}
            className="btn-primary"
          >
            Track Application
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className="btn-outline">
              Go to Dashboard
            </Link>
          )}
        </div>
      </Modal>
    </main>
  );
};

export default ApplyLoan;
