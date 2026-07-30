// Reusable Button Component
// We can pass different "variant" props to reuse this button everywhere

import "../css/Button.css";

const Button = ({ children, onClick, variant = "primary", type = "button", disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`custom-btn btn-${variant} ${disabled ? "btn-disabled" : ""}`}
    >
      {children}
    </button>
  );
};

export default Button;
