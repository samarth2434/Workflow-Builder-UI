import React from 'react';

const Header = ({ onSave, onUndo, onRedo, canUndo, canRedo }) => {
  const handleSave = () => {
    onSave();
    
    // Visual feedback
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn) {
      const originalText = saveBtn.textContent;
      saveBtn.textContent = 'Saved!';
      saveBtn.style.background = '#27ae60';
      
      setTimeout(() => {
        saveBtn.textContent = originalText;
        saveBtn.style.background = '';
      }, 2000);
    }
  };

  return (
    <header className="app-header">
      <h1>Workflow Builder</h1>
      <div className="header-controls">
        <button 
          className="btn btn-primary" 
          onClick={handleSave}
          title="Save Workflow (Ctrl+S)"
        >
          Save Workflow
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          Undo
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
        >
          Redo
        </button>
      </div>
    </header>
  );
};

export default Header;