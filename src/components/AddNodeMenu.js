import React, { useEffect, useRef } from 'react';

const nodeTypes = [
  { type: 'action', label: 'Add Action' },
  { type: 'branch', label: 'Add Branch' },
  { type: 'end', label: 'Add End' }
];

const AddNodeMenu = ({ x, y, onAddNode }) => {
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
  
  const handleMenuClick = (nodeType) => {
    onAddNode(nodeType);
  };
  
  return (
    <div
      ref={menuRef}
      className="add-node-menu"
      style={{
        left: `${x}px`,
        top: `${y}px`
      }}
    >
      {nodeTypes.map(({ type, label }) => (
        <div
          key={type}
          className="menu-item"
          onClick={() => handleMenuClick(type)}
        >
          {label}
        </div>
      ))}
    </div>
  );
};

export default AddNodeMenu;