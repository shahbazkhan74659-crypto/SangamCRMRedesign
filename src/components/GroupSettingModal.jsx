import React from 'react';
import { createPortal } from 'react-dom';
import './GroupSettingModal.css';

const GroupSettingModal = ({ isOpen, onClose, activeModule }) => {
  if (!isOpen || !activeModule) return null;

  return createPortal(
    <div className="gsm-overlay" onClick={onClose}>
      <div className="gsm-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="gsm-header">
          <div className="gsm-header-top">
            <div className="gsm-tab">
              <span className="gsm-tab-text">Group Setting</span>
              <div className="gsm-tab-indicator"></div>
            </div>
            <button className="gsm-close-btn" onClick={onClose} aria-label="Close modal">
              ×
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="gsm-body">
          <h3 className="gsm-section-title">Primary Grouping</h3>
          <hr className="gsm-divider" />

          <div className="gsm-grid">
            <div className="gsm-grid-divider"></div>

            {/* Left Column */}
            <div className="gsm-column">
              {[
                'Anniversary', 'Birthdate', 'Contract End Date',
                'Due Date', 'First Response', 'Invoice Date',
                'Reopen Ticket Date', 'Resolution End Date Time', 'Updated At'
              ].map((item) => (
                <label key={item} className="gsm-checkbox-label">
                  <input type="checkbox" className="gsm-checkbox" />
                  <span className="gsm-checkbox-text">{item}</span>
                </label>
              ))}
            </div>

            {/* Right Column */}
            <div className="gsm-column">
              {[
                'Auto Updated At', 'Close Date', 'Created At',
                'First Feedback Date', 'First Response End Date Time',
                'Last Communication Date', 'Reopen Until',
                'Start_Date_Time', 'Warranty Expiry Date'
              ].map((item) => (
                <label key={item} className="gsm-checkbox-label">
                  <input type="checkbox" className="gsm-checkbox" />
                  <span className="gsm-checkbox-text">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="gsm-secondary-section">
            <h3 className="gsm-section-title">Secondary Grouping</h3>
            <div className="gsm-secondary-divider"></div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default GroupSettingModal;
