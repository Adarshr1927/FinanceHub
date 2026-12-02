// Reusable EMI Calculator Component
// Side-by-side layout with visual principal vs. interest ratio bar

import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Slider from "@mui/material/Slider";
import "../css/EmiCalculator.css";

const EmiCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(11);
  const [tenureMonths, setTenureMonths] = useState(36);

  const { emi, totalInterest, totalPayable, principalPct } = useMemo(() => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 12 / 100;
    const months = Number(tenureMonths);

    if (monthlyRate === 0) {
      const flatEmi = principal / months;
      return {
        emi: flatEmi,
        totalInterest: 0,
        totalPayable: principal,
        principalPct: 100,
      };
    }

    const factor = Math.pow(1 + monthlyRate, months);
    const calculatedEmi = (principal * monthlyRate * factor) / (factor - 1);
    const totalAmount = calculatedEmi * months;
    const interestAmount = totalAmount - principal;
    const pct = Math.round((principal / totalAmount) * 100);

    return {
      emi: calculatedEmi,
      totalInterest: interestAmount,
      totalPayable: totalAmount,
      principalPct: pct,
    };
  }, [loanAmount, interestRate, tenureMonths]);

  const formatCurrency = (value) => Math.round(value).toLocaleString("en-IN");

  return (
    <div className="emi-calculator">
      <div className="emi-inputs">
        <div className="emi-input-group">
          <div className="emi-label-row">
            <label>Loan Amount</label>
            <span className="emi-value-pill tabular-nums">₹ {formatCurrency(loanAmount)}</span>
          </div>
          <Slider
            value={loanAmount}
            min={10000}
            max={2500000}
            step={5000}
            onChange={(e, value) => setLoanAmount(value)}
            sx={{ color: "#0f766e" }}
          />
          <div className="emi-scale-row tabular-nums">
            <span>₹10,000</span>
            <span>₹25,00,000</span>
          </div>
        </div>

        <div className="emi-input-group">
          <div className="emi-label-row">
            <label>Interest Rate (p.a.)</label>
            <span className="emi-value-pill tabular-nums">{interestRate}%</span>
          </div>
          <Slider
            value={interestRate}
            min={5}
            max={24}
            step={0.1}
            onChange={(e, value) => setInterestRate(value)}
            sx={{ color: "#0f766e" }}
          />
          <div className="emi-scale-row tabular-nums">
            <span>5%</span>
            <span>24%</span>
          </div>
        </div>

        <div className="emi-input-group">
          <div className="emi-label-row">
            <label>Repayment Tenure</label>
            <span className="emi-value-pill tabular-nums">{tenureMonths} months</span>
          </div>
          <Slider
            value={tenureMonths}
            min={6}
            max={84}
            step={1}
            onChange={(e, value) => setTenureMonths(value)}
            sx={{ color: "#0f766e" }}
          />
          <div className="emi-scale-row tabular-nums">
            <span>6 months</span>
            <span>84 months</span>
          </div>
        </div>
      </div>

      <div className="emi-summary-panel">
        <div className="emi-summary-top">
          <span>Monthly EMI</span>
          <h3 className="tabular-nums">₹ {formatCurrency(emi)}</h3>
        </div>

        {/* Principal vs Interest Ratio Bar */}
        <div className="emi-ratio-section">
          <div className="emi-ratio-bar" aria-label="Principal vs interest ratio">
            <div className="emi-ratio-principal" style={{ width: `${principalPct}%` }} />
            <div className="emi-ratio-interest" style={{ width: `${100 - principalPct}%` }} />
          </div>
          <div className="emi-ratio-legend">
            <span>
              <i className="legend-dot dot-principal" /> Principal ({principalPct}%)
            </span>
            <span>
              <i className="legend-dot dot-interest" /> Interest ({100 - principalPct}%)
            </span>
          </div>
        </div>

        <div className="emi-breakdown-list">
          <div className="emi-breakdown-item">
            <span>Principal amount</span>
            <strong className="tabular-nums">₹ {formatCurrency(loanAmount)}</strong>
          </div>
          <div className="emi-breakdown-item">
            <span>Total interest</span>
            <strong className="tabular-nums">₹ {formatCurrency(totalInterest)}</strong>
          </div>
          <div className="emi-breakdown-item emi-breakdown-total">
            <span>Total payable</span>
            <strong className="tabular-nums">₹ {formatCurrency(totalPayable)}</strong>
          </div>
        </div>

        <Link to="/apply-loan" className="btn-accent emi-apply-btn">
          Apply for ₹{formatCurrency(loanAmount)}
        </Link>
      </div>
    </div>
  );
};

export default EmiCalculator;
