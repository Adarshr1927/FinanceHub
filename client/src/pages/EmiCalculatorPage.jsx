// EMI Calculator Page
// Full dedicated page for the EMI Calculator tool

import EmiCalculator from "../components/EmiCalculator.jsx";
import "../css/PageHeader.css";

const EmiCalculatorPage = () => {
  return (
    <main>
      <section className="page-header">
        <h1>EMI Calculator</h1>
        <p>Plan your finances better by calculating your monthly EMI in advance.</p>
      </section>

      <section className="section">
        <EmiCalculator />

        <div className="container emi-info-box">
          <h3>How is EMI calculated?</h3>
          <p>
            EMI (Equated Monthly Installment) is calculated using the formula:
            EMI = [P x R x (1+R)^N] / [(1+R)^N - 1], where P is the principal loan amount,
            R is the monthly interest rate, and N is the number of monthly installments.
            Moving the sliders above instantly recalculates your EMI, total interest and
            total payable amount.
          </p>
        </div>
      </section>
    </main>
  );
};

export default EmiCalculatorPage;
