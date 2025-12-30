import React from 'react';

const nodeTypes = [
  {
    type: 'action',
    label: 'Action',
    description: 'Single step/task',
    className: 'action-node'
  },
  {
    type: 'branch',
    label: 'Branch',
    description: 'Decision point',
    className: 'branch-node'
  },
  {
    type: 'end',
    label: 'End',
    description: 'Final step',
    className: 'end-node'
  }
];

const Sidebar = ({ onNodeDrop }) => {
  const handleDragStart = (e, nodeType) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ nodeType }));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragEnd = (e) => {
    // Reset any visual feedback if needed
  };

  return (
    <aside className="sidebar">
      <h3>Node Types</h3>
      <div className="node-palette">
        {nodeTypes.map(({ type, label, description, className }) => (
          <div
            key={type}
            className="palette-item"
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            onDragEnd={handleDragEnd}
            title={`Drag to canvas to add ${label} node`}
          >
            <div className={`palette-node ${className}`}>
              {label}
            </div>
            <span>{description}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;