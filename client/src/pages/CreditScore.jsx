import { useState } from "react";
import "../css/CreditScore.css";
import "../css/PageHeader.css";

const factors = [
  { title: "Payment History", weight: 35, description: "Paying your EMIs and credit card bills on time." },
  { title: "Credit Utilization", weight: 30, description: "Percentage of available credit limit currently in use." },
  { title: "Credit History Length", weight: 15, description: "Age of your oldest active credit accounts." },
  { title: "Credit Mix", weight: 10, description: "Balanced mix of secured and unsecured credit." },
  { title: "New Credit Inquiries", weight: 10, description: "Frequency of recent hard credit pulls." },
];

const tips = [
  "Always pay EMIs and credit card bills before the due date",
  "Keep credit card utilization below 30% of your total limit",
  "Space out new loan or card applications to limit hard inquiries",
  "Review your credit report periodically to catch reporting errors",
  "Maintain older active accounts to preserve credit history length",
];

const CreditScore = () => {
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
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Demo score generator (does not query any external credit bureau)
    const dummyScore = Math.floor(650 + Math.random() * 200);
    setResult(dummyScore);
  };

  const getScoreMeta = (score) => {
    if (score >= 800) return { label: "Excellent", color: "#059669", bg: "#ecfdf5" };
    if (score >= 740) return { label: "Very Good", color: "#0f766e", bg: "#f0fdfa" };
    if (score >= 670) return { label: "Good", color: "#d97706", bg: "#fffbeb" };
    return { label: "Fair", color: "#dc2626", bg: "#fef2f2" };
  };

  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">Credit Health</span>
          <h1>Credit Score Guide & Simulator</h1>
          <p>
            Understand what drives your 300–900 credit score and run a quick demo estimate.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="score-range-card">
            <div className="score-range-header">
              <h2>Credit Score Bands (300–900)</h2>
              <p>Lenders typically prefer 740+ for the lowest personal loan interest rates.</p>
            </div>
            <div className="score-range-bar tabular-nums">
              <div className="range-segment range-poor">300–579<span>Poor</span></div>
              <div className="range-segment range-fair">580–669<span>Fair</span></div>
              <div className="range-segment range-good">670–739<span>Good</span></div>
              <div className="range-segment range-verygood">740–799<span>Very Good</span></div>
              <div className="range-segment range-excellent">800–900<span>Excellent</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Scoring Model</span>
              <h2 className="section-title">What makes up your score</h2>
            </div>
          </div>

          <div className="card-grid">
            {factors.map((factor) => (
              <div className="factor-card" key={factor.title}>
                <div className="factor-top">
                  <h4>{factor.title}</h4>
                  <span className="factor-weight tabular-nums">{factor.weight}%</span>
                </div>
                <div className="factor-bar-track">
                  <div className="factor-bar-fill" style={{ width: `${factor.weight * 2.2}%` }} />
                </div>
                <p>{factor.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container credit-bottom-grid">
          <div className="tips-card">
            <span className="section-eyebrow">Best Practices</span>
            <h2>How to improve your score</h2>
            <ul className="tips-list">
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="checker-card">
            <span className="section-eyebrow">Demo Simulator</span>
            <h2>Check Estimated Score</h2>
            <p className="checker-disclaimer">
              Demonstration tool only — does not perform a real bureau inquiry.
            </p>

            <form className="credit-score-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Aarav Sharma"
                />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label>PAN Number</label>
                <input
                  type="text"
                  name="panNumber"
                  value={formData.panNumber}
                  onChange={handleChange}
                  placeholder="ABCDE1234F"
                />
                {errors.panNumber && <span className="error-text">{errors.panNumber}</span>}
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <button type="submit" className="btn-primary">
                Check My Score
              </button>
            </form>

            {result && (
              <div
                className="score-result"
                style={{
                  backgroundColor: getScoreMeta(result).bg,
                  borderColor: getScoreMeta(result).color,
                }}
              >
                <p>Estimated Demo Score</p>
                <h2 className="tabular-nums" style={{ color: getScoreMeta(result).color }}>
                  {result}
                </h2>
                <span style={{ color: getScoreMeta(result).color }}>
                  {getScoreMeta(result).label}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CreditScore;
