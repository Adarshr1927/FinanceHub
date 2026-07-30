// Reusable Modal Component
// Used to show pop-up dialogs, e.g. success messages or confirmations

import CloseIcon from "@mui/icons-material/Close";
import "../css/Modal.css";

const Modal = ({ isOpen, onClose, title, children }) => {
  // If the modal is not open, render nothing
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* stopPropagation prevents clicks inside the modal from closing it */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
