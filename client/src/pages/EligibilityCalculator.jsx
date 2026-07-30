// Loan Eligibility Calculator Page
// A fast pre-check BEFORE the full application form: "how much could I
// even borrow?" Just two inputs (income + existing obligations), sent to
// the server, which reuses the same EMI formula and 50% income rule that
// the decision engine enforces on real applications.

import { useState } from "react";
import api from "../services/api.js";
import "../css/EligibilityCalculator.css";
import "../css/PageHeader.css";

const EligibilityCalculator = () => {
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [existingObligations, setExistingObligations] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!monthlyIncome || Number(monthlyIncome) <= 0) {
      setError("Please enter a valid monthly income");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/eligibility", {
        monthlyIncome,
        existingObligations: existingObligations || 0,
      });
      setResult(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <h1>Loan Eligibility Calculator</h1>
        <p>Find out how much you could borrow before you start a full application.</p>
      </section>

      <section className="section">
        <div className="eligibility-calculator">
          <form onSubmit={handleCheck} className="eligibility-form">
            <div className="form-group">
              <label>Monthly Income (₹)</label>
              <input
                type="number"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(e.target.value)}
                placeholder="e.g. 45000"
              />
            </div>

            <div className="form-group">
              <label>Existing Monthly Obligations (₹)</label>
              <input
                type="number"
                value={existingObligations}
                onChange={(e) => setExistingObligations(e.target.value)}
                placeholder="e.g. existing EMIs, rent - optional"
              />
            </div>

            {error && <span className="error-text">{error}</span>}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Checking..." : "Check Eligibility"}
            </button>
          </form>

          {result && (
            <div className="eligibility-results">
              <div className="eligibility-result-box eligibility-result-highlight">
                <p>Suggested Max Loan Amount</p>
                <h3>₹ {result.maxLoanAmount.toLocaleString("en-IN")}</h3>
              </div>
              <div className="eligibility-result-box">
                <p>Estimated Monthly EMI</p>
                <h3>₹ {result.estimatedEmi.toLocaleString("en-IN")}</h3>
              </div>
              <p className="eligibility-note">
                Based on an assumed {result.assumedInterestRate}% annual interest rate over{" "}
                {result.assumedTenureMonths} months, keeping your EMI within 50% of disposable income.
                Your actual offer may vary once you submit a full application.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default EligibilityCalculator;
