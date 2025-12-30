import React, { useState, useEffect, useRef } from 'react';

const EditModal = ({ title, onSave, onCancel }) => {
  const [inputValue, setInputValue] = useState(title);
  const inputRef = useRef(null);
  
  useEffect(() => {
    setInputValue(title);
    // Focus input when modal opens
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [title]);
  
  const handleSave = () => {
    if (inputValue.trim()) {
      onSave(inputValue.trim());
    }
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };
  
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };
  
  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h3>Edit Node</h3>
          <button className="close-btn" onClick={onCancel}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <label htmlFor="nodeTitle">Node Title:</label>
          <input
            ref={inputRef}
            id="nodeTitle"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter node title"
          />
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
            <button className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditModal;