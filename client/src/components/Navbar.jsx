// Navbar Component
// Clean fintech header with grouped Tools dropdown and JWT session controls

import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import { useAuth } from "../context/AuthContext.jsx";
import "../css/Navbar.css";

const calculatorLinks = [
  { name: "EMI Calculator", path: "/emi-calculator", desc: "Estimate monthly installments" },
  { name: "Eligibility Check", path: "/eligibility-calculator", desc: "See how much you can borrow" },
  { name: "Credit Score", path: "/credit-score", desc: "Check score factors & simulator" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const closeAll = () => {
    setMenuOpen(false);
    setToolsOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    closeAll();
    navigate("/");
  };

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "U";

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeAll}>
          <span className="logo-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 19V9l8-5 8 5v10M9 19v-6h6v6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="logo-text">
            Finance<span>Hub</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className={`navbar-nav ${menuOpen ? "active" : ""}`} aria-label="Main navigation">
          <ul className="navbar-links">
            <li>
              <NavLink
                to="/personal-loan"
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                onClick={closeAll}
              >
                Personal Loan
              </NavLink>
            </li>

            <li className="nav-dropdown" ref={toolsRef}>
              <button
                type="button"
                className={`nav-link nav-dropdown-trigger ${toolsOpen ? "active-link" : ""}`}
                onClick={() => setToolsOpen((prev) => !prev)}
                aria-expanded={toolsOpen}
              >
                Calculators <KeyboardArrowDownIcon fontSize="small" />
              </button>

              {toolsOpen && (
                <div className="nav-dropdown-menu">
                  {calculatorLinks.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        isActive ? "dropdown-item dropdown-item-active" : "dropdown-item"
                      }
                      onClick={closeAll}
                    >
                      <span className="dropdown-item-title">{item.name}</span>
                      <span className="dropdown-item-desc">{item.desc}</span>
                    </NavLink>
                  ))}
                </div>
              )}
            </li>

            {/* Direct mobile links for Calculators */}
            {calculatorLinks.map((item) => (
              <li className="nav-mobile-only" key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                  onClick={closeAll}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}

            <li>
              <NavLink
                to="/loan-tracker"
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                onClick={closeAll}
              >
                Track Loan
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/blog"
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                onClick={closeAll}
              >
                Resources
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                onClick={closeAll}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
                onClick={closeAll}
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Mobile Auth & CTA */}
          <div className="navbar-actions-mobile">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn-outline" onClick={closeAll}>
                  <DashboardOutlinedIcon fontSize="small" /> Dashboard ({user?.fullName?.split(" ")[0]})
                </Link>
                <button type="button" className="btn-ghost" onClick={handleLogout}>
                  <LogoutIcon fontSize="small" /> Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-outline" onClick={closeAll}>
                Sign In
              </Link>
            )}
            <Link to="/apply-loan" className="btn-primary" onClick={closeAll}>
              Apply Now
            </Link>
          </div>
        </nav>

        {/* Desktop Auth & CTA */}
        <div className="navbar-actions-desktop">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-user-pill" onClick={closeAll}>
                <span className="nav-user-avatar">{getInitials(user?.fullName)}</span>
                <span className="nav-user-name">{user?.fullName?.split(" ")[0]}</span>
              </Link>
              <button
                type="button"
                className="btn-ghost nav-logout-btn"
                onClick={handleLogout}
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogoutIcon fontSize="small" />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-ghost" onClick={closeAll}>
              Sign In
            </Link>
          )}
          <Link to="/apply-loan" className="btn-primary" onClick={closeAll}>
            Apply Now
          </Link>
        </div>

        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
