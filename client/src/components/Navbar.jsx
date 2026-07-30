// Navbar Component
// Shown on every page. Handles both desktop menu and mobile hamburger menu.

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import "../css/Navbar.css";

const Navbar = () => {
  // This state controls whether the mobile menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Personal Loan", path: "/personal-loan" },
    { name: "EMI Calculator", path: "/emi-calculator" },
    { name: "Eligibility Calculator", path: "/eligibility-calculator" },
    { name: "Credit Score", path: "/credit-score" },
    { name: "Loan Tracker", path: "/loan-tracker" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <AccountBalanceIcon className="logo-icon" />
          <span>
            Finance<span className="logo-highlight">Hub</span>
          </span>
        </Link>

        {/* Desktop menu links */}
        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          {/* Apply Now button is more visible on mobile inside the dropdown too */}
          <li className="navbar-cta-mobile">
            <Link to="/apply-loan" className="btn-primary" onClick={closeMenu}>
              Apply Now
            </Link>
          </li>
        </ul>

        {/* Apply Now button (desktop only) */}
        <Link to="/apply-loan" className="btn-primary navbar-cta-desktop">
          Apply Now
        </Link>

        {/* Hamburger icon, only visible on mobile screens */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
