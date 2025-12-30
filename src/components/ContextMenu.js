import React, { useEffect, useRef } from 'react';

const ContextMenu = ({ x, y, onAction }) => {
  const menuRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        // Menu will be hidden by parent component
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleMenuClick = (action) => {
    onAction(action);
  };
  
  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{
        left: `${x}px`,
        top: `${y}px`
      }}
    >
      <div 
        className="menu-item" 
        onClick={() => handleMenuClick('edit')}
      >
        Edit Node
      </div>
      <div 
        className="menu-item" 
        onClick={() => handleMenuClick('delete')}
      >
        Delete Node
      </div>
    </div>
  );
};

export default ContextMenu;