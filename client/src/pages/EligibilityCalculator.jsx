import { useState } from "react";
import { Link } from "react-router-dom";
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
      setError("Please enter a valid monthly income.");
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
        <div className="page-header-inner">
          <span className="page-header-kicker">Pre-Qualification</span>
          <h1>Loan Eligibility Calculator</h1>
          <p>
            See how much you could borrow based on your monthly income and existing obligations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eligibility-calculator">
            <form onSubmit={handleCheck} className="eligibility-form">
              <div className="form-group">
                <label>Net Monthly Income (₹)</label>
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
                  placeholder="Existing EMIs or fixed rent (optional)"
                />
              </div>

              {error && <div className="alert-banner alert-error">{error}</div>}

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Calculating..." : "Check Eligibility"}
              </button>
            </form>

            <div className="eligibility-output-panel">
              {result ? (
                <>
                  <div className="eligibility-result-box eligibility-result-highlight">
                    <p>Suggested Max Loan Amount</p>
                    <h3 className="tabular-nums">
                      ₹ {result.maxLoanAmount.toLocaleString("en-IN")}
                    </h3>
                  </div>
                  <div className="eligibility-result-box">
                    <p>Estimated Monthly EMI</p>
                    <h3 className="tabular-nums">
                      ₹ {result.estimatedEmi.toLocaleString("en-IN")}
                    </h3>
                  </div>
                  <p className="eligibility-note">
                    Assumes {result.assumedInterestRate}% p.a. over {result.assumedTenureMonths}{" "}
                    months, keeping total EMIs within 50% of disposable income.
                  </p>
                  <Link to="/apply-loan" className="btn-accent" style={{ width: "100%" }}>
                    Apply for This Loan
                  </Link>
                </>
              ) : (
                <div className="eligibility-placeholder">
                  <span>Instant Estimate</span>
                  <h3>Enter your income to preview your borrowing limit</h3>
                  <p>
                    Uses the exact 50% debt-to-income threshold enforced by our automated decision
                    engine.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EligibilityCalculator;
