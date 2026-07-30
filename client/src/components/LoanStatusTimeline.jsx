// Reusable Loan Status Timeline Component
// Displays a horizontal/vertical progress timeline based on the current loan status

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CancelIcon from "@mui/icons-material/Cancel";
import "../css/LoanStatusTimeline.css";

// The normal journey a loan application goes through
const NORMAL_STEPS = ["Submitted", "Under Verification", "Approved", "Disbursed"];

const LoanStatusTimeline = ({ status }) => {
  // Special case: if the loan was rejected, we show a different timeline
  const isRejected = status === "Rejected";

  const steps = isRejected ? ["Submitted", "Under Verification", "Rejected"] : NORMAL_STEPS;
  const currentIndex = steps.indexOf(status);

  return (
    <div className="timeline">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isRejectedStep = isRejected && step === "Rejected" && isCurrent;

        return (
          <div className="timeline-step" key={step}>
            <div className="timeline-icon-wrapper">
              {isRejectedStep ? (
                <CancelIcon className="timeline-icon icon-rejected" />
              ) : isCompleted || isCurrent ? (
                <CheckCircleIcon className="timeline-icon icon-completed" />
              ) : (
                <RadioButtonUncheckedIcon className="timeline-icon icon-pending" />
              )}

              {/* Connecting line, not shown after the last step */}
              {index !== steps.length - 1 && (
                <div className={`timeline-line ${index < currentIndex ? "line-completed" : ""}`} />
              )}
            </div>
            <p className={isCurrent ? "timeline-label-active" : "timeline-label"}>{step}</p>
          </div>
        );
      })}
    </div>
  );
};

export default LoanStatusTimeline;
