// Reusable FAQ Accordion Component
// Takes an array of { question, answer } objects and renders an expandable list

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "../css/FaqAccordion.css";

const FaqAccordion = ({ faqs }) => {
  // Tracks which FAQ panel is currently expanded (only one open at a time)
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panelId) => (event, isExpanded) => {
    setExpanded(isExpanded ? panelId : false);
  };

  return (
    <div className="faq-accordion-wrapper">
      {faqs.map((faq, index) => (
        <Accordion
          key={faq._id || index}
          expanded={expanded === index}
          onChange={handleChange(index)}
          className="faq-item"
          disableGutters
          elevation={0}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <p className="faq-question">{faq.question}</p>
          </AccordionSummary>
          <AccordionDetails>
            <p className="faq-answer">{faq.answer}</p>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default FaqAccordion;
