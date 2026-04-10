import { motion, AnimatePresence } from "framer-motion";
import { FiAlertTriangle, FiX } from "react-icons/fi";
import "./ConfirmModal.css";

export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          id="confirm-modal-overlay"
        >
          <motion.div
            className="modal-content glass"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            id="confirm-modal"
          >
            <button className="modal-close-btn" onClick={onClose} aria-label="Fermer">
              <FiX />
            </button>

            <div className="modal-icon">
              <FiAlertTriangle />
            </div>

            <h3 className="modal-title">{title || "Confirmer"}</h3>
            <p className="modal-message">{message || "Êtes-vous sûr de vouloir continuer ?"}</p>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={onClose} id="modal-cancel-btn">
                Annuler
              </button>
              <button className="btn-danger" onClick={onConfirm} id="modal-confirm-btn">
                Confirmer
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
