// Personal Loan Page
// Detailed information page about our personal loan product

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FaqAccordion from "../components/FaqAccordion.jsx";
import api from "../services/api.js";
import "../css/PersonalLoan.css";

const benefits = [
  "Loan amount up to ₹25,00,000",
  "Interest rates starting from 10.5% per annum",
  "Flexible tenure from 6 months up to 60 months",
  "No collateral or guarantor required",
  "Quick digital disbursal within 24-48 hours",
];

const eligibility = [
  "Age between 21 to 58 years",
  "Minimum monthly income of ₹15,000",
  "Salaried or self-employed individuals",
  "Minimum credit score of 650",
  "Indian resident with valid KYC documents",
];

const documents = [
  "PAN Card and Aadhaar Card",
  "Latest 3 months salary slips (for salaried applicants)",
  "Last 6 months bank statement",
  "Passport size photograph",
  "Address proof (utility bill / rent agreement)",
];

const process = [
  { title: "Fill Application", description: "Complete the online application form with your details." },
  { title: "Document Upload", description: "Upload the required KYC and income documents." },
  { title: "Verification", description: "Our team verifies your information digitally." },
  { title: "Disbursal", description: "Approved loan amount is credited to your bank account." },
];

const PersonalLoan = () => {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await api.get("/faqs?category=personal-loan");
        setFaqs(response.data.data);
      } catch (error) {
        console.log("Error fetching FAQs:", error.message);
      }
    };
    fetchFaqs();
  }, []);

  return (
    <main>
      {/* Overview Section */}
      <section className="section personal-loan-hero">
        <div className="container">
          <h1>Personal Loan</h1>
          <p>
            A FinanceHub Personal Loan gives you the freedom to fund life's important moments -
            weddings, travel, medical emergencies, home renovation or debt consolidation -
            without pledging any collateral.
          </p>
          <Link to="/apply-loan" className="btn-primary">Apply Now</Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <h2 className="section-title">Key Benefits</h2>
        <div className="container list-grid">
          {benefits.map((item) => (
            <div className="list-item" key={item}>
              <CheckCircleIcon className="list-icon" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="section section-gray">
        <h2 className="section-title">Eligibility Criteria</h2>
        <div className="container list-grid">
          {eligibility.map((item) => (
            <div className="list-item" key={item}>
              <CheckCircleIcon className="list-icon" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interest Rates Section */}
      <section className="section">
        <h2 className="section-title">Interest Rates & Charges</h2>
        <div className="container">
          <table className="rate-table">
            <thead>
              <tr>
                <th>Particular</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Interest Rate</td><td>10.5% - 22% per annum</td></tr>
              <tr><td>Processing Fee</td><td>Up to 2% of loan amount</td></tr>
              <tr><td>Loan Tenure</td><td>6 to 60 months</td></tr>
              <tr><td>Prepayment Charges</td><td>Nil after 12 EMIs</td></tr>
              <tr><td>Late Payment Fee</td><td>2% per month on overdue amount</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Required Documents Section */}
      <section className="section section-gray">
        <h2 className="section-title">Required Documents</h2>
        <div className="container list-grid">
          {documents.map((item) => (
            <div className="list-item" key={item}>
              <CheckCircleIcon className="list-icon" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Loan Process Section */}
      <section className="section">
        <h2 className="section-title">Loan Process</h2>
        <div className="container how-it-works-grid">
          {process.map((item, index) => (
            <div className="how-it-works-card" key={item.title}>
              <div className="how-step-number">{index + 1}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section section-gray">
        <h2 className="section-title">Frequently Asked Questions</h2>
        {faqs.length > 0 ? (
          <FaqAccordion faqs={faqs} />
        ) : (
          <p className="section-subtitle">FAQs for this section will appear here.</p>
        )}
      </section>

      {/* Apply CTA */}
      <section className="section apply-cta-section">
        <h2>Ready to get started?</h2>
        <p>Apply now and get an instant decision on your personal loan.</p>
        <Link to="/apply-loan" className="btn-primary">Apply Now</Link>
      </section>
    </main>
  );
};

export default PersonalLoan;
