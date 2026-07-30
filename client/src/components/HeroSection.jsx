// Hero Section Component
// Shown at the top of the Home page

import { Link } from "react-router-dom";
import VerifiedIcon from "@mui/icons-material/Verified";
import "../css/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-badge">
          <VerifiedIcon fontSize="small" /> RBI Registered NBFC Partner
        </span>

        <h1 className="hero-title">
          Personal Loans that fit <span>your life</span>, not the other way around
        </h1>

        <p className="hero-subtitle">
          Get instant approval on personal loans up to ₹25 Lakhs with minimal
          documentation, flexible tenure, and interest rates starting at 10.5% p.a.
        </p>

        <div className="hero-actions">
          <Link to="/apply-loan" className="btn-primary">
            Apply Now
          </Link>
          <Link to="/emi-calculator" className="btn-outline-link">
            Calculate EMI
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <h3>2 Lakh+</h3>
            <p>Happy Customers</p>
          </div>
          <div>
            <h3>₹500 Cr+</h3>
            <p>Loans Disbursed</p>
          </div>
          <div>
            <h3>4.8/5</h3>
            <p>Customer Rating</p>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <div className="hero-card-1">
          <p>Loan Approved</p>
          <h4>₹5,00,000</h4>
        </div>
        <div className="hero-card-2">
          <p>Monthly EMI</p>
          <h4>₹9,850</h4>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
