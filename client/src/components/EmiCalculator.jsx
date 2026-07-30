// Reusable EMI Calculator Component
// Used both on the Home page (preview) and the full EMI Calculator page
// Formula used: EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]
// P = Principal loan amount, R = monthly interest rate, N = number of monthly installments

import { useState, useEffect } from "react";
import Slider from "@mui/material/Slider";
import "../css/EmiCalculator.css";

const EmiCalculator = () => {
  // Default starting values for the calculator
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(11);
  const [tenureMonths, setTenureMonths] = useState(36);

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayable, setTotalPayable] = useState(0);

  // Recalculate every time one of the inputs changes
  useEffect(() => {
    calculateEmi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loanAmount, interestRate, tenureMonths]);

  const calculateEmi = () => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 12 / 100;
    const months = Number(tenureMonths);

    // Guard against dividing by zero if interest rate is 0
    if (monthlyRate === 0) {
      const flatEmi = principal / months;
      setEmi(flatEmi);
      setTotalInterest(0);
      setTotalPayable(principal);
      return;
    }

    const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, months);
    const denominator = Math.pow(1 + monthlyRate, months) - 1;
    const calculatedEmi = numerator / denominator;

    const totalAmount = calculatedEmi * months;
    const interestAmount = totalAmount - principal;

    setEmi(calculatedEmi);
    setTotalPayable(totalAmount);
    setTotalInterest(interestAmount);
  };

  // Helper function to format numbers as Indian Rupees
  const formatCurrency = (value) => {
    return Math.round(value).toLocaleString("en-IN");
  };

  return (
    <div className="emi-calculator">
      <div className="emi-inputs">
        {/* Loan Amount */}
        <div className="emi-input-group">
          <div className="emi-label-row">
            <label>Loan Amount</label>
            <span>₹ {formatCurrency(loanAmount)}</span>
          </div>
          <Slider
            value={loanAmount}
            min={10000}
            max={2500000}
            step={5000}
            onChange={(e, value) => setLoanAmount(value)}
            sx={{ color: "#e53946" }}
          />
        </div>

        {/* Interest Rate */}
        <div className="emi-input-group">
          <div className="emi-label-row">
            <label>Interest Rate (per year)</label>
            <span>{interestRate} %</span>
          </div>
          <Slider
            value={interestRate}
            min={5}
            max={24}
            step={0.1}
            onChange={(e, value) => setInterestRate(value)}
            sx={{ color: "#e53946" }}
          />
        </div>

        {/* Loan Tenure */}
        <div className="emi-input-group">
          <div className="emi-label-row">
            <label>Loan Tenure (months)</label>
            <span>{tenureMonths} months</span>
          </div>
          <Slider
            value={tenureMonths}
            min={6}
            max={84}
            step={1}
            onChange={(e, value) => setTenureMonths(value)}
            sx={{ color: "#e53946" }}
          />
        </div>
      </div>

      {/* Results */}
      <div className="emi-results">
        <div className="emi-result-box emi-result-highlight">
          <p>Monthly EMI</p>
          <h3>₹ {formatCurrency(emi)}</h3>
        </div>
        <div className="emi-result-box">
          <p>Total Interest Payable</p>
          <h3>₹ {formatCurrency(totalInterest)}</h3>
        </div>
        <div className="emi-result-box">
          <p>Total Amount Payable</p>
          <h3>₹ {formatCurrency(totalPayable)}</h3>
        </div>
      </div>
    </div>
  );
};

export default EmiCalculator;
