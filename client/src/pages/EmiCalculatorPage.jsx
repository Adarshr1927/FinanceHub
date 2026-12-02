import EmiCalculator from "../components/EmiCalculator.jsx";
import "../css/PageHeader.css";

const EmiCalculatorPage = () => {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">Repayment Planner</span>
          <h1>EMI Calculator</h1>
          <p>
            Calculate your exact monthly installment, total interest, and principal split in real
            time.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <EmiCalculator />

          <div className="emi-info-box">
            <h3>How is EMI calculated?</h3>
            <p>
              EMI (Equated Monthly Installment) uses the standard reducing-balance formula:
              EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1], where P is the loan principal, R is the
              monthly interest rate (annual rate ÷ 12 ÷ 100), and N is the tenure in months.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EmiCalculatorPage;
