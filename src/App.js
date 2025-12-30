import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas';
import ContextMenu from './components/ContextMenu';
import EditModal from './components/EditModal';
import AddNodeMenu from './components/AddNodeMenu';
import { useWorkflowState } from './hooks/useWorkflowState';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

function App() {
  const {
    nodes,
    connections,
    selectedNode,
    history,
    historyIndex,
    addNode,
    updateNode,
    deleteNode,
    selectNode,
    addConnection,
    undo,
    redo,
    saveWorkflow
  } = useWorkflowState();

  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, nodeId: null });
  const [editModal, setEditModal] = useState({ visible: false, nodeId: null, title: '' });
  const [addNodeMenu, setAddNodeMenu] = useState({ 
    visible: false, 
    x: 0, 
    y: 0, 
    parentNodeId: null, 
    branchType: 'default' 
  });

  const canvasRef = useRef(null);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onUndo: undo,
    onRedo: redo,
    onSave: saveWorkflow,
    onDelete: () => {
      if (selectedNode && selectedNode !== 'start') {
        deleteNode(selectedNode);
      }
    },
    onEscape: () => {
      setContextMenu({ visible: false, x: 0, y: 0, nodeId: null });
      setEditModal({ visible: false, nodeId: null, title: '' });
      setAddNodeMenu({ visible: false, x: 0, y: 0, parentNodeId: null, branchType: 'default' });
    }
  });

  // Handle canvas click
  const handleCanvasClick = useCallback((e) => {
    if (e.target === canvasRef.current) {
      selectNode(null);
    }
    // Hide menus on any click
    setContextMenu({ visible: false, x: 0, y: 0, nodeId: null });
    setAddNodeMenu({ visible: false, x: 0, y: 0, parentNodeId: null, branchType: 'default' });
  }, [selectNode]);

  // Handle context menu
  const handleContextMenu = useCallback((e, nodeId) => {
    e.preventDefault();
    if (nodeId && nodeId !== 'start') {
      selectNode(nodeId);
      setContextMenu({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        nodeId
      });
    }
  }, [selectNode]);

  // Handle node drop from palette
  const handleNodeDrop = useCallback((nodeType, x, y) => {
    addNode(nodeType, x, y);
  }, [addNode]);

  // Handle connection point click
  const handleConnectionClick = useCallback((nodeId, branchType, x, y) => {
    setAddNodeMenu({
      visible: true,
      x,
      y,
      parentNodeId: nodeId,
      branchType
    });
  }, []);

  // Handle add node from menu
  const handleAddNode = useCallback((nodeType) => {
    if (addNodeMenu.parentNodeId) {
      const parentNode = nodes.find(n => n.id === addNodeMenu.parentNodeId);
      if (parentNode) {
        // Calculate position for new node
        let newX = parentNode.x;
        let newY = parentNode.y + 150;
        
        if (addNodeMenu.branchType === 'true') {
          newX += 200;
        } else if (addNodeMenu.branchType === 'false') {
          newX -= 200;
        }
        
        const newNode = addNode(nodeType, newX, newY);
        addConnection(addNodeMenu.parentNodeId, newNode.id, addNodeMenu.branchType);
      }
    }
    setAddNodeMenu({ visible: false, x: 0, y: 0, parentNodeId: null, branchType: 'default' });
  }, [addNodeMenu, nodes, addNode, addConnection]);

  // Handle context menu actions
  const handleContextMenuAction = useCallback((action) => {
    switch (action) {
      case 'edit':
        if (contextMenu.nodeId) {
          const node = nodes.find(n => n.id === contextMenu.nodeId);
          if (node) {
            setEditModal({
              visible: true,
              nodeId: node.id,
              title: node.title
            });
          }
        }
        break;
      case 'delete':
        if (contextMenu.nodeId) {
          deleteNode(contextMenu.nodeId);
        }
        break;
      default:
        break;
    }
    setContextMenu({ visible: false, x: 0, y: 0, nodeId: null });
  }, [contextMenu.nodeId, nodes, deleteNode]);

  // Handle node edit
  const handleNodeEdit = useCallback((nodeId) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node && nodeId !== 'start') {
      setEditModal({
        visible: true,
        nodeId: node.id,
        title: node.title
      });
    }
  }, [nodes]);

  // Handle save edit
  const handleSaveEdit = useCallback((title) => {
    if (editModal.nodeId && title.trim()) {
      updateNode(editModal.nodeId, { title: title.trim() });
    }
    setEditModal({ visible: false, nodeId: null, title: '' });
  }, [editModal.nodeId, updateNode]);

  // Handle node position update
  const handleNodeMove = useCallback((nodeId, x, y) => {
    updateNode(nodeId, { x, y });
  }, [updateNode]);

  return (
    <div className="app-container">
      <Header 
        onSave={saveWorkflow}
        onUndo={undo}
        onRedo={redo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
      />
      
      <div className="main-content">
        <Sidebar onNodeDrop={handleNodeDrop} />
        
        <div className="canvas-container">
          <div className="canvas-instructions">
            <p>💡 <strong>How to use:</strong> Drag nodes from sidebar OR hover over nodes and click the blue connection points to add connected nodes</p>
          </div>
          <WorkflowCanvas
            ref={canvasRef}
            nodes={nodes}
            connections={connections}
            selectedNode={selectedNode}
            onCanvasClick={handleCanvasClick}
            onContextMenu={handleContextMenu}
            onNodeSelect={selectNode}
            onNodeEdit={handleNodeEdit}
            onNodeMove={handleNodeMove}
            onConnectionClick={handleConnectionClick}
            onNodeDrop={handleNodeDrop}
          />
        </div>
      </div>

      {contextMenu.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onAction={handleContextMenuAction}
        />
      )}

      {editModal.visible && (
        <EditModal
          title={editModal.title}
          onSave={handleSaveEdit}
          onCancel={() => setEditModal({ visible: false, nodeId: null, title: '' })}
        />
      )}

      {addNodeMenu.visible && (
        <AddNodeMenu
          x={addNodeMenu.x}
          y={addNodeMenu.y}
          onAddNode={handleAddNode}
        />
      )}
    </div>
  );
}

export default App;