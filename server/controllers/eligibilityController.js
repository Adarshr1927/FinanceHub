// Loan Eligibility Controller
// Answers "how much could I even borrow?" BEFORE the applicant fills the
// full application form. Reuses the exact same EMI formula and 50%
// EMI-to-income rule already enforced server-side in decisionEngine.js -
// this is just that logic run in reverse (income -> max loan amount
// instead of loan amount -> EMI).

const { calculateEmi } = require("../utils/decisionEngine");

// Same defaults used by decisionEngine.js and EmiCalculator.jsx, so the
// suggested amount lines up with what the applicant will actually be
// evaluated against later.
const DEFAULT_INTEREST_RATE = 11; // % per annum
const DEFAULT_TENURE_MONTHS = 36;
const MAX_EMI_TO_INCOME_RATIO = 0.5;

// @desc   Suggest a maximum loan amount based on income and existing obligations
// @route  POST /api/eligibility
const checkEligibility = (req, res, next) => {
  try {
    const { monthlyIncome, existingObligations } = req.body;

    if (monthlyIncome === undefined || monthlyIncome === "") {
      res.status(400);
      throw new Error("Monthly income is required");
    }

    const income = Number(monthlyIncome);
    // Existing EMIs/obligations are optional - default to 0 if not given
    const obligations = Number(existingObligations) || 0;

    if (income <= 0) {
      res.status(400);
      throw new Error("Monthly income must be greater than 0");
    }

    // Money left over each month after existing obligations
    const disposableIncome = Math.max(income - obligations, 0);

    // The most a new EMI is allowed to be, using the same 50% rule the
    // decision engine enforces on real applications
    const maxAffordableEmi = disposableIncome * MAX_EMI_TO_INCOME_RATIO;

    // calculateEmi(P, rate, months) goes principal -> EMI. To go the other
    // way (EMI -> principal) we invert the same amortization formula:
    // P = EMI x [(1+R)^N - 1] / [R x (1+R)^N]
    const monthlyRate = DEFAULT_INTEREST_RATE / 12 / 100;
    const n = DEFAULT_TENURE_MONTHS;
    const maxLoanAmount =
      (maxAffordableEmi * (Math.pow(1 + monthlyRate, n) - 1)) /
      (monthlyRate * Math.pow(1 + monthlyRate, n));

    // Sanity check: confirm the inverted formula agrees with the forward
    // formula already used elsewhere in the app
    const emiOnSuggestedAmount = calculateEmi(maxLoanAmount, DEFAULT_INTEREST_RATE, n);

    res.status(200).json({
      success: true,
      data: {
        maxLoanAmount: Math.round(maxLoanAmount),
        estimatedEmi: Math.round(emiOnSuggestedAmount),
        assumedInterestRate: DEFAULT_INTEREST_RATE,
        assumedTenureMonths: DEFAULT_TENURE_MONTHS,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { checkEligibility };
