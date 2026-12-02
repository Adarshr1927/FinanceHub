// Footer Component

import { Link } from "react-router-dom";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import "../css/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 19V9l8-5 8 5v10M9 19v-6h6v6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>
              Finance<span>Hub</span>
            </span>
          </Link>
          <p>
            Transparent personal loans, real-time application tracking, and straightforward
            repayment calculators built for borrowers across India.
          </p>
          <div className="footer-socials">
            <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
              <FacebookIcon fontSize="small" />
            </a>
            <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              <InstagramIcon fontSize="small" />
            </a>
            <a href="#twitter" aria-label="Twitter" onClick={(e) => e.preventDefault()}>
              <TwitterIcon fontSize="small" />
            </a>
            <a href="#linkedin" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
              <LinkedInIcon fontSize="small" />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Products & Tools</h4>
          <ul>
            <li><Link to="/personal-loan">Personal Loan</Link></li>
            <li><Link to="/emi-calculator">EMI Calculator</Link></li>
            <li><Link to="/eligibility-calculator">Eligibility Calculator</Link></li>
            <li><Link to="/credit-score">Credit Score Check</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Account & Support</h4>
          <ul>
            <li><Link to="/apply-loan">Apply Now</Link></li>
            <li><Link to="/loan-tracker">Track Application</Link></li>
            <li><Link to="/login">Borrower Sign In</Link></li>
            <li><Link to="/register">Create Account</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About FinanceHub</Link></li>
            <li><Link to="/blog">Resources & Guides</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li className="footer-muted">support@financehub.com</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {currentYear} FinanceHub. All rights reserved.</p>
        <p className="footer-disclaimer">
          Rates and eligibility figures shown are indicative.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
