import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import FaqAccordion from "../components/FaqAccordion.jsx";
import api from "../services/api.js";
import "../css/PersonalLoan.css";
import "../css/PageHeader.css";

const benefits = [
  "Loan amounts from ₹10,000 up to ₹25,00,000",
  "Fixed interest rates starting at 10.5% per annum",
  "Flexible repayment tenure from 6 to 60 months",
  "Zero collateral or third-party guarantor required",
  "Digital verification and disbursal within 24–48 hours",
];

const eligibility = [
  "Applicant age between 21 and 58 years",
  "Minimum net monthly income of ₹15,000",
  "Salaried or self-employed individuals",
  "Minimum credit score of 650",
  "Indian resident with valid KYC documentation",
];

const documents = [
  "PAN Card and Aadhaar Card",
  "Latest 3 months salary slips (salaried applicants)",
  "Last 6 months bank account statement",
  "Recent passport-size photograph",
  "Address proof (utility bill or rent agreement)",
];

const process = [
  { step: "01", title: "Fill Application", description: "Complete the digital form with income and personal details." },
  { step: "02", title: "Document Upload", description: "Submit basic KYC and income statements online." },
  { step: "03", title: "Verification", description: "Automated & specialist verification within hours." },
  { step: "04", title: "Disbursal", description: "Approved amount is transferred directly to your bank account." },
];

const PersonalLoan = () => {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await api.get("/faqs?category=personal-loan");
        setFaqs(response.data.data || []);
      } catch (error) {
        console.log("Error fetching FAQs:", error.message);
      }
    };
    fetchFaqs();
  }, []);

  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner pl-header-grid">
          <div>
            <span className="page-header-kicker">Unsecured Credit</span>
            <h1>Personal Loan</h1>
            <p>
              Fund weddings, medical emergencies, travel, home upgrades, or debt consolidation with
              fixed monthly EMIs and upfront fee disclosure.
            </p>
            <div className="pl-header-actions">
              <Link to="/apply-loan" className="btn-primary">Apply Now</Link>
              <Link to="/eligibility-calculator" className="btn-outline">Check Eligibility</Link>
            </div>
          </div>

          <div className="pl-key-highlights">
            <div>
              <span>Interest Rate</span>
              <strong className="tabular-nums">10.5% – 22% p.a.</strong>
            </div>
            <div>
              <span>Max Loan</span>
              <strong className="tabular-nums">₹25,00,000</strong>
            </div>
            <div>
              <span>Tenure</span>
              <strong className="tabular-nums">6 – 60 months</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Highlights</span>
              <h2 className="section-title">Key loan benefits</h2>
            </div>
          </div>
          <div className="list-grid">
            {benefits.map((item) => (
              <div className="list-item" key={item}>
                <CheckCircleOutlineIcon className="list-icon" fontSize="small" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Requirements</span>
              <h2 className="section-title">Eligibility criteria</h2>
            </div>
          </div>
          <div className="list-grid">
            {eligibility.map((item) => (
              <div className="list-item" key={item}>
                <CheckCircleOutlineIcon className="list-icon" fontSize="small" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Pricing</span>
              <h2 className="section-title">Interest rates & fee schedule</h2>
            </div>
          </div>
          <div className="rate-table-wrap">
            <table className="rate-table">
              <thead>
                <tr>
                  <th>Particular</th>
                  <th>Terms & Charges</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <tr><td>Interest Rate</td><td>10.5% – 22% per annum</td></tr>
                <tr><td>Processing Fee</td><td>Up to 2% of loan amount</td></tr>
                <tr><td>Loan Tenure</td><td>6 to 60 months</td></tr>
                <tr><td>Prepayment Charges</td><td>Nil after 12 EMIs</td></tr>
                <tr><td>Late Payment Fee</td><td>2% per month on overdue amount</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Documentation</span>
              <h2 className="section-title">Required documents</h2>
            </div>
          </div>
          <div className="list-grid">
            {documents.map((item) => (
              <div className="list-item" key={item}>
                <CheckCircleOutlineIcon className="list-icon" fontSize="small" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Workflow</span>
              <h2 className="section-title">How disbursal works</h2>
            </div>
          </div>
          <div className="how-it-works-grid">
            {process.map((item) => (
              <div className="how-it-works-card" key={item.title}>
                <span className="how-step-index">{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <span className="section-eyebrow">Questions</span>
            <h2 className="section-title section-title-center">Personal loan FAQs</h2>
          </div>
          {faqs.length > 0 ? (
            <FaqAccordion faqs={faqs} />
          ) : (
            <p className="section-subtitle section-subtitle-center">
              FAQs for this section will appear here.
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="apply-cta-section">
            <div>
              <h2>Ready to get an instant decision?</h2>
              <p>Complete your digital application in under 3 minutes.</p>
            </div>
            <Link to="/apply-loan" className="btn-accent">Apply Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PersonalLoan;
