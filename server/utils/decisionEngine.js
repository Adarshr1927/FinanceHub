// Loan Decision Engine
// A small, rule-based "instant decisioning" helper.
//
// Real lenders (including the kind of company this project models) don't make
// every applicant wait for a human to review their file - simple, safe cases
// get an automatic decision immediately, and only the genuinely borderline or
// risky ones get queued for manual underwriting.
//
// This function does NOT touch the database - it just takes the application
// data plus a (dummy) credit score and returns a decision. Keeping it pure
// (no DB calls, no req/res) makes it easy to unit test on its own.

// Roughly mirrors the eligibility rules already stated on the Personal Loan
// page (age 21-58, min income 15000, min credit score 650), so the decision
// engine enforces server-side what the UI only ever promised, not enforced.
const MIN_AGE = 21;
const MAX_AGE = 58;
const MIN_MONTHLY_INCOME = 15000;
const MIN_CREDIT_SCORE = 650;

// A lender wants to see that the monthly EMI won't swallow the applicant's
// income. This is the same amortization formula used in EmiCalculator.jsx,
// reused here so the decision is based on the applicant's *actual* requested
// amount, not a guess.
const calculateEmi = (principal, annualRatePercent, months) => {
  const monthlyRate = annualRatePercent / 12 / 100;
  if (monthlyRate === 0) return principal / months;

  const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, months);
  const denominator = Math.pow(1 + monthlyRate, months) - 1;
  return numerator / denominator;
};

// Assumed defaults for applications that don't specify a rate/tenure yet -
// matches the defaults already used in EmiCalculator.jsx.
const DEFAULT_INTEREST_RATE = 11; // % per annum
const DEFAULT_TENURE_MONTHS = 36;

// Lenders generally don't want a single EMI eating up more than ~50% of
// monthly income - beyond that, the applicant is considered over-leveraged.
const MAX_EMI_TO_INCOME_RATIO = 0.5;

/**
 * Evaluates a loan application and returns an automated decision.
 *
 * @param {Object} application - fields from the loan application (fullName not needed here)
 * @param {number} application.dateOfBirth - applicant's date of birth
 * @param {number} application.monthlyIncome
 * @param {number} application.loanAmount
 * @param {number} [creditScore] - optional dummy credit score (300-900). If not
 *   provided, a random score in the same range used by the Credit Score page
 *   is generated, since this project doesn't have a real bureau integration.
 * @returns {{ decision: "Approved"|"Rejected"|"Under Verification", reason: string, emi: number }}
 */
const evaluateLoanApplication = (application, creditScore) => {
  const { dateOfBirth, monthlyIncome, loanAmount } = application;

  const age = new Date().getFullYear() - new Date(dateOfBirth).getFullYear();
  const score = creditScore ?? Math.floor(650 + Math.random() * 200);

  const emi = calculateEmi(Number(loanAmount), DEFAULT_INTEREST_RATE, DEFAULT_TENURE_MONTHS);
  const emiToIncomeRatio = emi / Number(monthlyIncome);

  // Total transparency figures - "Responsible Lending" means showing the
  // applicant the full cost of the loan up front, not just the monthly bite.
  // Same numbers EmiCalculator.jsx already shows on the EMI Calculator page,
  // just computed here too so they can be saved with the application.
  const totalRepayment = emi * DEFAULT_TENURE_MONTHS;
  const totalInterest = totalRepayment - Number(loanAmount);

  // Hard rejects - outside basic eligibility, no point queuing for manual review
  if (age < MIN_AGE || age > MAX_AGE) {
    return {
      decision: "Rejected",
      reason: `Applicant age (${age}) is outside the eligible range of ${MIN_AGE}-${MAX_AGE} years`,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalRepayment: Math.round(totalRepayment),
    };
  }

  if (Number(monthlyIncome) < MIN_MONTHLY_INCOME) {
    return {
      decision: "Rejected",
      reason: `Monthly income is below the minimum requirement of ₹${MIN_MONTHLY_INCOME.toLocaleString("en-IN")}`,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalRepayment: Math.round(totalRepayment),
    };
  }

  if (score < MIN_CREDIT_SCORE) {
    return {
      decision: "Rejected",
      reason: `Credit score (${score}) is below the minimum requirement of ${MIN_CREDIT_SCORE}`,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalRepayment: Math.round(totalRepayment),
    };
  }

  // Borderline case - technically eligible, but the EMI would take too large
  // a bite out of monthly income. This isn't an automatic "no", it's a case
  // a human underwriter should look at (e.g. they may have other income).
  if (emiToIncomeRatio > MAX_EMI_TO_INCOME_RATIO) {
    return {
      decision: "Under Verification",
      reason: `Estimated EMI (₹${Math.round(emi).toLocaleString("en-IN")}) is more than ${Math.round(
        MAX_EMI_TO_INCOME_RATIO * 100
      )}% of monthly income - sent for manual review`,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalRepayment: Math.round(totalRepayment),
    };
  }

  // Passed every automated check - approve instantly, no human needed
  return {
    decision: "Approved",
    reason: `Income-to-EMI ratio (${Math.round(emiToIncomeRatio * 100)}%) and credit score (${score}) are within approval limits`,
    emi: Math.round(emi),
    totalInterest: Math.round(totalInterest),
    totalRepayment: Math.round(totalRepayment),
  };
};

module.exports = { evaluateLoanApplication, calculateEmi };
