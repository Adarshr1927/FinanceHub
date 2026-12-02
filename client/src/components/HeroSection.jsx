// Hero Section Component
// Two-column editorial fintech layout with an interactive live loan offer preview

import { useState } from "react";
import { Link } from "react-router-dom";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "../css/HeroSection.css";

const AMOUNT_OPTIONS = [200000, 500000, 1000000];
const TENURE_OPTIONS = [12, 36, 60];
const SAMPLE_RATE = 10.5;

const HeroSection = () => {
  const [amount, setAmount] = useState(500000);
  const [tenure, setTenure] = useState(36);

  const monthlyRate = SAMPLE_RATE / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, tenure);
  const emi = Math.round((amount * monthlyRate * factor) / (factor - 1));
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - amount;

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <VerifiedUserOutlinedIcon sx={{ fontSize: 16 }} />
            <span>RBI-Compliant NBFC Partner • 100% Paperless</span>
          </div>

          <h1 className="hero-title">
            Personal credit built around <span>clear, upfront numbers.</span>
          </h1>

          <p className="hero-subtitle">
            Borrow up to ₹25 Lakhs with fixed rates starting at 10.5% p.a., instant eligibility
            decisions, and full repayment transparency before you commit.
          </p>

          <div className="hero-actions">
            <Link to="/apply-loan" className="btn-primary hero-btn-lg">
              Apply for a Loan <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </Link>
            <Link to="/eligibility-calculator" className="btn-outline hero-btn-lg">
              Check Eligibility
            </Link>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <strong className="tabular-nums">2L+</strong>
              <span>Verified borrowers</span>
            </div>
            <div className="hero-metric">
              <strong className="tabular-nums">₹500 Cr+</strong>
              <span>Loans disbursed</span>
            </div>
            <div className="hero-metric">
              <strong className="tabular-nums">10.5% p.a.</strong>
              <span>Starting rate</span>
            </div>
            <div className="hero-metric">
              <strong className="tabular-nums">24 hrs</strong>
              <span>Avg. disbursal</span>
            </div>
          </div>
        </div>

        {/* Interactive Loan Offer Preview Card */}
        <div className="hero-offer-card">
          <div className="offer-card-header">
            <div>
              <span className="offer-card-label">Quick Offer Estimate</span>
              <h3>Personal Loan</h3>
            </div>
            <span className="offer-rate-pill tabular-nums">{SAMPLE_RATE}% p.a.</span>
          </div>

          <div className="offer-selector-group">
            <span className="offer-selector-label">Loan Amount</span>
            <div className="offer-pill-row">
              {AMOUNT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`offer-pill ${amount === opt ? "offer-pill-active" : ""}`}
                  onClick={() => setAmount(opt)}
                >
                  ₹{opt / 100000}L
                </button>
              ))}
            </div>
          </div>

          <div className="offer-selector-group">
            <span className="offer-selector-label">Repayment Tenure</span>
            <div className="offer-pill-row">
              {TENURE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`offer-pill ${tenure === opt ? "offer-pill-active" : ""}`}
                  onClick={() => setTenure(opt)}
                >
                  {opt} months
                </button>
              ))}
            </div>
          </div>

          <div className="offer-emi-highlight">
            <div>
              <span>Estimated Monthly EMI</span>
              <h2 className="tabular-nums">₹ {emi.toLocaleString("en-IN")}</h2>
            </div>
            <span className="offer-zero-fee">Zero hidden fees</span>
          </div>

          <div className="offer-breakdown">
            <div className="offer-breakdown-row">
              <span>Principal amount</span>
              <strong className="tabular-nums">₹ {amount.toLocaleString("en-IN")}</strong>
            </div>
            <div className="offer-breakdown-row">
              <span>Total interest</span>
              <strong className="tabular-nums">₹ {totalInterest.toLocaleString("en-IN")}</strong>
            </div>
            <div className="offer-breakdown-row">
              <span>Total payable</span>
              <strong className="tabular-nums">₹ {totalPayable.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <Link to="/emi-calculator" className="btn-accent offer-card-cta">
            Customize in EMI Calculator
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
