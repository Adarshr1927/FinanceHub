// Credit Score Page
// Educational content about credit scores + a dummy credit score checker form

import { useState } from "react";
import "../css/CreditScore.css";
import "../css/PageHeader.css";

const factors = [
  { title: "Payment History", weight: "35%", description: "Paying your EMIs and credit card bills on time." },
  { title: "Credit Utilization", weight: "30%", description: "How much of your available credit limit you use." },
  { title: "Credit History Length", weight: "15%", description: "How long you have held credit accounts." },
  { title: "Credit Mix", weight: "10%", description: "A healthy mix of secured and unsecured loans." },
  { title: "New Credit Inquiries", weight: "10%", description: "Number of times you've recently applied for credit." },
];

const tips = [
  "Always pay your EMIs and credit card bills before the due date",
  "Try to keep your credit utilization below 30% of your limit",
  "Avoid applying for multiple loans or cards in a short period",
  "Regularly check your credit report for errors",
  "Maintain a healthy mix of secured and unsecured credit",
];

const CreditScore = () => {
  // Form state for the dummy credit score checker
  const [formData, setFormData] = useState({ fullName: "", panNumber: "", phone: "" });
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber.toUpperCase())) {
      newErrors.panNumber = "Enter a valid PAN number (e.g. ABCDE1234F)";
    }
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10 digit phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // This is a DUMMY checker - it does not call any real credit bureau.
    // We just generate a random score for demonstration purposes.
    const dummyScore = Math.floor(650 + Math.random() * 200);
    setResult(dummyScore);
  };

  const getScoreLabel = (score) => {
    if (score >= 800) return { label: "Excellent", color: "#1e8e3e" };
    if (score >= 740) return { label: "Very Good", color: "#4caf50" };
    if (score >= 670) return { label: "Good", color: "#f9a825" };
    return { label: "Fair", color: "#e53946" };
  };

  return (
    <main>
      <section className="page-header">
        <h1>Credit Score</h1>
        <p>Understand your credit score and learn how to improve it over time.</p>
      </section>

      {/* What is Credit Score */}
      <section className="section">
        <h2 className="section-title">What is a Credit Score?</h2>
        <p className="section-subtitle">
          A credit score is a 3-digit number, usually ranging from 300 to 900, that reflects
          your creditworthiness based on your past borrowing and repayment behavior. Lenders use
          this score to decide whether to approve your loan application and at what interest rate.
        </p>
      </section>

      {/* Credit Score Range */}
      <section className="section section-gray">
        <h2 className="section-title">Credit Score Range</h2>
        <div className="container score-range-bar">
          <div className="range-segment range-poor">300-579 Poor</div>
          <div className="range-segment range-fair">580-669 Fair</div>
          <div className="range-segment range-good">670-739 Good</div>
          <div className="range-segment range-verygood">740-799 Very Good</div>
          <div className="range-segment range-excellent">800-900 Excellent</div>
        </div>
      </section>

      {/* Factors Affecting Score */}
      <section className="section">
        <h2 className="section-title">Factors Affecting Your Credit Score</h2>
        <div className="container card-grid">
          {factors.map((factor) => (
            <div className="factor-card" key={factor.title}>
              <h4>{factor.title}</h4>
              <span className="factor-weight">{factor.weight}</span>
              <p>{factor.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tips Section */}
      <section className="section section-gray">
        <h2 className="section-title">Tips to Improve Your Credit Score</h2>
        <ul className="tips-list container">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* Dummy Credit Score Checker */}
      <section className="section">
        <h2 className="section-title">Check Your Credit Score</h2>
        <p className="section-subtitle">
          This is a demo checker for demonstration purposes only and does not connect to a real credit bureau.
        </p>

        <form className="credit-score-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
            {errors.fullName && <span className="error-text">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label>PAN Number</label>
            <input type="text" name="panNumber" value={formData.panNumber} onChange={handleChange} placeholder="ABCDE1234F" />
            {errors.panNumber && <span className="error-text">{errors.panNumber}</span>}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="10 digit mobile number" />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>

          <button type="submit" className="btn-primary">Check My Score</button>
        </form>

        {result && (
          <div className="score-result">
            <p>Your Estimated Credit Score</p>
            <h2 style={{ color: getScoreLabel(result).color }}>{result}</h2>
            <span style={{ color: getScoreLabel(result).color }}>{getScoreLabel(result).label}</span>
          </div>
        )}
      </section>
    </main>
  );
};

export default CreditScore;
