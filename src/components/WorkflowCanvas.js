import React, { forwardRef, useCallback } from 'react';
import WorkflowNode from './WorkflowNode';
import ConnectionLine from './ConnectionLine';

const WorkflowCanvas = forwardRef(({
  nodes,
  connections,
  selectedNode,
  onCanvasClick,
  onContextMenu,
  onNodeSelect,
  onNodeEdit,
  onNodeMove,
  onConnectionClick,
  onNodeDrop
}, ref) => {
  
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  // Handle canvas drop - create custom event to notify parent
  const handleCanvasDrop = useCallback((e) => {
    e.preventDefault();
    
    try {
      const data = JSON.parse(e.dataTransfer.getData('application/json'));
      
      if (data.nodeType) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create a custom event to notify parent
        const dropEvent = new CustomEvent('nodeDrop', {
          detail: { nodeType: data.nodeType, x, y }
        });
        e.currentTarget.dispatchEvent(dropEvent);
      }
    } catch (error) {
      console.error('Error parsing drop data:', error);
    }
  }, []);

  // Set up the custom event listener
  React.useEffect(() => {
    const canvas = ref.current;
    if (canvas && onNodeDrop) {
      const handleNodeDrop = (e) => {
        const { nodeType, x, y } = e.detail;
        onNodeDrop(nodeType, x, y);
      };
      
      canvas.addEventListener('nodeDrop', handleNodeDrop);
      return () => canvas.removeEventListener('nodeDrop', handleNodeDrop);
    }
  }, [onNodeDrop, ref]);

  return (
    <div
      ref={ref}
      className="workflow-canvas"
      onClick={onCanvasClick}
      onDragOver={handleDragOver}
      onDrop={handleCanvasDrop}
    >
      {/* Render connection lines first (behind nodes) */}
      {connections.map(connection => (
        <ConnectionLine
          key={connection.id}
          connection={connection}
          nodes={nodes}
        />
      ))}
      
      {/* Render nodes */}
      {nodes.map(node => (
        <WorkflowNode
          key={node.id}
          node={node}
          isSelected={selectedNode === node.id}
          onSelect={onNodeSelect}
          onEdit={onNodeEdit}
          onMove={onNodeMove}
          onContextMenu={onContextMenu}
          onConnectionClick={onConnectionClick}
        />
      ))}
    </div>
  );
});

WorkflowCanvas.displayName = 'WorkflowCanvas';

export default WorkflowCanvas;