// Apply Loan Page
// Full loan application form with client-side validation, submitted to MongoDB via API

import { useState } from "react";
import Modal from "../components/Modal.jsx";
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

// What the applicant should actually do next, depending on the decision -
// "Approved" doesn't mean the money just shows up, it means there's now a
// concrete next action (contacting support to proceed to disbursal).
const getNextStepsMessage = (status) => {
  switch (status) {
    case "Approved":
      return "Please contact our customer support team to complete verification and proceed to disbursal.";
    case "Under Verification":
      return "Your application needs a closer look from our team - we'll reach out within 1-2 business days with an update.";
    case "Rejected":
      return "You don't meet the eligibility criteria at this time. You're welcome to review the requirements on the Personal Loan page and re-apply once they're met.";
    default:
      return "";
  }
};


const ApplyLoan = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [applicationNumber, setApplicationNumber] = useState("");
  // Holds the instant decision returned by the backend's decision engine
  // (status + why + estimated EMI), so we can show it right away instead of
  // making the user check the tracker separately.
  const [decisionResult, setDecisionResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validates every field and returns true only if there are no errors
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Enter a valid email address";

    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = "Enter a valid 10 digit phone number";

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required";
    } else {
      // Check the applicant is at least 21 years old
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
      setFormData(initialFormState);
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong while submitting your application");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <h1>Apply for a Personal Loan</h1>
        <p>Fill in the details below and get an instant decision on your loan application.</p>
      </section>

      <section className="section">
        <form className="apply-loan-form" onSubmit={handleSubmit}>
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
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="10 digit mobile number" />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} />
              {errors.dateOfBirth && <span className="error-text">{errors.dateOfBirth}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Occupation</label>
              <select name="occupation" value={formData.occupation} onChange={handleChange}>
                <option value="">Select Occupation</option>
                <option value="Salaried">Salaried</option>
                <option value="Self Employed">Self Employed</option>
                <option value="Business Owner">Business Owner</option>
              </select>
              {errors.occupation && <span className="error-text">{errors.occupation}</span>}
            </div>

            <div className="form-group">
              <label>Monthly Income (₹)</label>
              <input type="number" name="monthlyIncome" value={formData.monthlyIncome} onChange={handleChange} />
              {errors.monthlyIncome && <span className="error-text">{errors.monthlyIncome}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Loan Amount Required (₹)</label>
            <input type="number" name="loanAmount" value={formData.loanAmount} onChange={handleChange} />
            {errors.loanAmount && <span className="error-text">{errors.loanAmount}</span>}
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea name="address" rows="3" value={formData.address} onChange={handleChange} />
            {errors.address && <span className="error-text">{errors.address}</span>}
          </div>

          <button type="submit" className="btn-primary apply-submit-btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </section>

      {/* Success Modal - now shows the instant decision, not just the application number */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Application Submitted!"
      >
        <p>Your loan application has been submitted successfully.</p>
        <p className="modal-app-number">
          Your Application Number: <strong>{applicationNumber}</strong>
        </p>

        {decisionResult && (
          <div className={`decision-result decision-${decisionResult.status.replace(/\s+/g, "-").toLowerCase()}`}>
            <p className="decision-status">
              Status: <strong>{decisionResult.status}</strong>
            </p>
            <p className="decision-reason">{decisionResult.reason}</p>
            {decisionResult.emi > 0 && (
              <p className="decision-emi">
                Estimated Monthly EMI: <strong>₹ {decisionResult.emi.toLocaleString("en-IN")}</strong>
              </p>
            )}
            {decisionResult.totalInterest > 0 && (
              <p className="decision-emi">
                Total Interest Payable: <strong>₹ {decisionResult.totalInterest.toLocaleString("en-IN")}</strong>
              </p>
            )}
            {decisionResult.totalRepayment > 0 && (
              <p className="decision-emi">
                Total Amount Repayable: <strong>₹ {decisionResult.totalRepayment.toLocaleString("en-IN")}</strong>
              </p>
            )}
            <p className="decision-next-steps">{getNextStepsMessage(decisionResult.status)}</p>
          </div>
        )}

        <p>Please save this number to track your application status later.</p>
      </Modal>
    </main>
  );
};

export default ApplyLoan;
