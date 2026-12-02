import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "../css/Card.css";

const LoanCard = ({ icon, title, description, link, badge }) => {
  return (
    <div className="loan-card">
      <div className="loan-card-top">
        <div className="feature-icon">{icon}</div>
        {badge && <span className="loan-card-badge">{badge}</span>}
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
      <Link to={link} className="loan-card-link">
        Explore details <ArrowForwardIcon sx={{ fontSize: 16 }} />
      </Link>
    </div>
  );
};

export default LoanCard;
