// Footer Component
// Shown at the bottom of every page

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
      <div className="footer-container">
        {/* Column 1: About */}
        <div className="footer-column">
          <h3 className="footer-logo">
            Finance<span>Hub</span>
          </h3>
          <p>
            FinanceHub helps you get quick, transparent and hassle-free personal loans
            with the best interest rates in the market.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Loan Services */}
        <div className="footer-column">
          <h4>Loan Services</h4>
          <ul>
            <li><Link to="/personal-loan">Personal Loan</Link></li>
            <li><Link to="/emi-calculator">EMI Calculator</Link></li>
            <li><Link to="/credit-score">Credit Score Check</Link></li>
            <li><Link to="/loan-tracker">Track Application</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Details + Newsletter */}
        <div className="footer-column">
          <h4>Contact Us</h4>
          <ul>
            <li>123, Business Park, Gorakhpur, UP</li>
            <li>+91 98765 43210</li>
            <li>support@financehub.com</li>
          </ul>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="Twitter"><TwitterIcon /></a>
            <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} FinanceHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
