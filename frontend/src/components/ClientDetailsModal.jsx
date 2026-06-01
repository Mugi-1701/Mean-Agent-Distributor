import React, { useEffect } from 'react';
import '../styles/ClientDetailsModal.css';

const ClientDetailsModal = ({ isOpen, client, onClose }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div className="client-modal-overlay" onClick={handleOverlayClick}>
      <div className="client-modal-card" role="dialog" aria-modal="true" aria-labelledby="client-modal-title">
        <div className="client-modal-icon">👤</div>
        <h3 id="client-modal-title" className="client-modal-title">Client Details</h3>
        <div className="client-modal-body">
          <div className="client-row">
            <span className="client-label">Name</span>
            <span className="client-value">{client?.firstName || '-'}</span>
          </div>
          <div className="client-row">
            <span className="client-label">Phone</span>
            <span className="client-value">{client?.phone || '-'}</span>
          </div>
          <div className="client-row">
            <span className="client-label">Notes</span>
            <span className="client-value">{client?.notes || '-'}</span>
          </div>
          <div className="client-row">
            <span className="client-label">Assigned Agent</span>
            <span className="client-value">{client?.assignedAgentName || '-'}</span>
          </div>
        </div>
        <div className="client-modal-actions">
          <button className="client-modal-close" type="button" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ClientDetailsModal;
