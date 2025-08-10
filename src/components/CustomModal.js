import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import '../styles/CustomModal.css';

const CustomModal = ({ show, handleClose, title, children }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    if (show && modalRef.current) {
      modalRef.current.focus(); // Focus modal for accessibility
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div
        ref={modalRef}
        className="modal-container"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button
            onClick={handleClose}
            className="modal-close-button"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {children}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button
            onClick={handleClose}
            className="modal-close-btn"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomModal;