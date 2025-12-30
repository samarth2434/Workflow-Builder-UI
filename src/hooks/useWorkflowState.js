import { useState, useCallback, useRef } from 'react';

const INITIAL_NODES = [
  {
    id: 'start',
    type: 'start',
    title: 'Start',
    x: 300,
    y: 100,
    connections: []
  }
];

export const useWorkflowState = () => {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [connections, setConnections] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const nodeCounter = useRef(0);

  // Generate unique node ID
  const generateNodeId = useCallback(() => {
    return `node_${++nodeCounter.current}`;
  }, []);

  // Save current state to history
  const saveToHistory = useCallback(() => {
    const currentState = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      connections: JSON.parse(JSON.stringify(connections)),
      nodeCounter: nodeCounter.current
    };

    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(currentState);
      if (newHistory.length > 50) {
        newHistory.shift();
      }
      return newHistory;
    });
    
    setHistoryIndex(prev => prev + 1);
  }, [nodes, connections, historyIndex]);

  // Add new node
  const addNode = useCallback((type, x, y, title = null) => {
    const defaultTitles = {
      action: 'New Action',
      branch: 'Decision Point',
      end: 'End'
    };

    const newNode = {
      id: generateNodeId(),
      type,
      title: title || defaultTitles[type],
      x: Math.max(0, x - 60), // Center the node on drop point
      y: Math.max(0, y - 20),
      connections: []
    };

    setNodes(prev => [...prev, newNode]);
    
    // Save to history after state update
    setTimeout(saveToHistory, 100);
    
    return newNode;
  }, [generateNodeId, saveToHistory]);

  // Update node
  const updateNode = useCallback((nodeId, updates) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ));
    setTimeout(saveToHistory, 100);
  }, [saveToHistory]);

  // Delete node
  const deleteNode = useCallback((nodeId) => {
    if (nodeId === 'start') return;

    // Remove the node
    setNodes(prev => prev.filter(node => node.id !== nodeId));
    
    // Remove connections involving this node
    setConnections(prev => prev.filter(conn => 
      conn.from !== nodeId && conn.to !== nodeId
    ));
    
    if (selectedNode === nodeId) {
      setSelectedNode(null);
    }
    
    setTimeout(saveToHistory, 100);
  }, [selectedNode, saveToHistory]);

  // Select node
  const selectNode = useCallback((nodeId) => {
    setSelectedNode(nodeId);
  }, []);

  // Add connection
  const addConnection = useCallback((fromNodeId, toNodeId, type = 'default') => {
    const connectionId = `${fromNodeId}-${toNodeId}-${type}`;
    
    const newConnection = {
      id: connectionId,
      from: fromNodeId,
      to: toNodeId,
      type
    };

    setConnections(prev => [...prev, newConnection]);
    setTimeout(saveToHistory, 100);
  }, [saveToHistory]);

  // Undo
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1];
      setNodes(prevState.nodes);
      setConnections(prevState.connections);
      nodeCounter.current = prevState.nodeCounter;
      setHistoryIndex(prev => prev - 1);
    }
  }, [history, historyIndex]);

  // Redo
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1];
      setNodes(nextState.nodes);
      setConnections(nextState.connections);
      nodeCounter.current = nextState.nodeCounter;
      setHistoryIndex(prev => prev + 1);
    }
  }, [history, historyIndex]);

  // Save workflow
  const saveWorkflow = useCallback(() => {
    const workflow = {
      nodes: nodes.reduce((acc, node) => {
        acc[node.id] = node;
        return acc;
      }, {}),
      connections: connections.reduce((acc, conn) => {
        acc[conn.id] = conn;
        return acc;
      }, {}),
      metadata: {
        created: new Date().toISOString(),
        version: '1.0',
        nodeCount: nodes.length,
        connectionCount: connections.length
      }
    };

    console.log('Workflow saved:', workflow);
    
    // Download as JSON file
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `workflow_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);

    return workflow;
  }, [nodes, connections]);

  return {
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
  };
};