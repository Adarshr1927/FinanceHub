// Reusable Loan Category Card Component
// Used on the Home page to display different loan categories

import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "../css/Card.css";

const LoanCard = ({ icon, title, description, link }) => {
  return (
    <div className="loan-card">
      <div className="feature-icon">{icon}</div>
      <h4>{title}</h4>
      <p>{description}</p>
      <Link to={link} className="loan-card-link">
        Learn More <ArrowForwardIcon fontSize="small" />
      </Link>
    </div>
  );
};

export default LoanCard;
