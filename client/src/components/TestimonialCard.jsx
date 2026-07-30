// Reusable Testimonial Card Component

import Rating from "@mui/material/Rating";
import "../css/TestimonialCard.css";

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      <Rating value={testimonial.rating} readOnly size="small" />
      <p className="testimonial-message">"{testimonial.message}"</p>
      <div className="testimonial-footer">
        <div className="testimonial-avatar">
          {testimonial.customerName.charAt(0)}
        </div>
        <div>
          <h5>{testimonial.customerName}</h5>
          <span>{testimonial.designation}</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
