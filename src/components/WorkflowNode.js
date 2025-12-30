import React, { useCallback, useRef } from 'react';

const WorkflowNode = ({
  node,
  isSelected,
  onSelect,
  onEdit,
  onMove,
  onContextMenu,
  onConnectionClick
}) => {
  const nodeRef = useRef(null);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleClick = useCallback((e) => {
    e.stopPropagation();
    onSelect(node.id);
  }, [node.id, onSelect]);

  const handleDoubleClick = useCallback((e) => {
    e.stopPropagation();
    if (node.id !== 'start') {
      onEdit(node.id);
    }
  }, [node.id, onEdit]);

  const handleContextMenu = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    onContextMenu(e, node.id);
  }, [node.id, onContextMenu]);

  const handleMouseDown = useCallback((e) => {
    if (e.button === 0) { // Left mouse button
      isDragging.current = true;
      dragStart.current = {
        x: e.clientX - node.x,
        y: e.clientY - node.y
      };
      
      const handleMouseMove = (e) => {
        if (isDragging.current) {
          const newX = e.clientX - dragStart.current.x;
          const newY = e.clientY - dragStart.current.y;
          
          // Update position immediately for smooth dragging
          if (nodeRef.current) {
            nodeRef.current.style.left = `${newX}px`;
            nodeRef.current.style.top = `${newY}px`;
          }
        }
      };

      const handleMouseUp = (e) => {
        if (isDragging.current) {
          const newX = e.clientX - dragStart.current.x;
          const newY = e.clientY - dragStart.current.y;
          
          onMove(node.id, newX, newY);
          isDragging.current = false;
        }
        
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
  }, [node.id, node.x, node.y, onMove]);

  const handleConnectionClick = useCallback((e, branchType = 'default') => {
    e.stopPropagation();
    
    const rect = e.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.bottom + 10;
    
    onConnectionClick(node.id, branchType, x, y);
  }, [node.id, onConnectionClick]);

  const renderConnectionPoints = () => {
    const points = [];
    
    // Input connection point (except for start node)
    if (node.type !== 'start') {
      points.push(
        <div
          key="input"
          className="connection-point input"
          title="Input connection"
        />
      );
    }
    
    // Output connection points based on node type
    if (node.type === 'start' || node.type === 'action') {
      points.push(
        <div
          key="output"
          className="connection-point output"
          onClick={(e) => handleConnectionClick(e, 'default')}
          title="Add next step"
        />
      );
    } else if (node.type === 'branch') {
      points.push(
        <div
          key="true"
          className="connection-point branch-true"
          onClick={(e) => handleConnectionClick(e, 'true')}
          title="Add step for True branch"
        />,
        <div
          key="false"
          className="connection-point branch-false"
          onClick={(e) => handleConnectionClick(e, 'false')}
          title="Add step for False branch"
        />
      );
    }
    // End nodes have no output points
    
    return points;
  };

  const getNodeClassName = () => {
    let className = `workflow-node ${node.type}-node`;
    if (isSelected) className += ' selected';
    if (isDragging.current) className += ' dragging';
    return className;
  };

  return (
    <div
      ref={nodeRef}
      className={getNodeClassName()}
      style={{
        left: `${node.x}px`,
        top: `${node.y}px`
      }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onContextMenu={handleContextMenu}
      onMouseDown={handleMouseDown}
      title={`${node.type.charAt(0).toUpperCase() + node.type.slice(1)} Node: ${node.title}`}
    >
      {node.title}
      {renderConnectionPoints()}
    </div>
  );
};

export default WorkflowNode;