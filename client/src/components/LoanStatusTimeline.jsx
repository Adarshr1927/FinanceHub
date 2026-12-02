import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CancelIcon from "@mui/icons-material/Cancel";
import "../css/LoanStatusTimeline.css";

const NORMAL_STEPS = ["Submitted", "Under Verification", "Approved", "Disbursed"];

const LoanStatusTimeline = ({ status }) => {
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
