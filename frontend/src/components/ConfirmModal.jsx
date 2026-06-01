import React, { useEffect } from 'react';
import '../styles/ConfirmModal.css';

const ConfirmModal = ({ isOpen, title, message, agentName, onConfirm, onCancel }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onCancel?.();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  const messageText = typeof message === 'string' ? message : message?.text;
  const badgeText = agentName || (typeof message === 'object' && message?.badge ? message.badge : null);

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onCancel?.();
    }
  };

  return (
    <div className="confirm-overlay" onClick={handleOverlayClick}>
      <div className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <div className="confirm-icon">⚠️</div>
        <h3 id="confirm-title" className="confirm-title">{title}</h3>
        <p className="confirm-message">{messageText}</p>
        {badgeText && <div className="confirm-badge">{badgeText}</div>}
        <div className="confirm-actions">
          <button className="confirm-btn cancel" onClick={onCancel} type="button">Cancel</button>
          <button className="confirm-btn delete" onClick={onConfirm} type="button">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
