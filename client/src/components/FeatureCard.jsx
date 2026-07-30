// Reusable Feature Card Component
// Used in "Why Choose Us" and "Features" sections
// Takes an MUI icon component, title and description as props

import "../css/Card.css";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
};

export default FeatureCard;
