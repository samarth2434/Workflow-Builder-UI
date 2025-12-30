import React, { useMemo } from 'react';

const ConnectionLine = ({ connection, nodes }) => {
  const pathData = useMemo(() => {
    const fromNode = nodes.find(n => n.id === connection.from);
    const toNode = nodes.find(n => n.id === connection.to);
    
    if (!fromNode || !toNode) return null;
    
    // Calculate connection points based on node type and connection type
    let fromX, fromY, toX, toY;
    
    // From node connection point
    if (connection.type === 'true') {
      fromX = fromNode.x + 120; // Right side of branch node
      fromY = fromNode.y + 40;  // Middle height
    } else if (connection.type === 'false') {
      fromX = fromNode.x;       // Left side of branch node
      fromY = fromNode.y + 40;  // Middle height
    } else {
      fromX = fromNode.x + 60;  // Center bottom of node
      fromY = fromNode.y + 80;  // Bottom of node
    }
    
    // To node connection point (always top center)
    toX = toNode.x + 60;  // Center of node
    toY = toNode.y;       // Top of node
    
    // Create curved path
    const midY = (fromY + toY) / 2;
    const controlPoint1Y = fromY + (midY - fromY) * 0.5;
    const controlPoint2Y = toY - (toY - midY) * 0.5;
    
    return `M ${fromX} ${fromY} C ${fromX} ${controlPoint1Y} ${toX} ${controlPoint2Y} ${toX} ${toY}`;
  }, [connection, nodes]);
  
  if (!pathData) return null;
  
  const getStrokeColor = () => {
    switch (connection.type) {
      case 'true':
        return '#27ae60';
      case 'false':
        return '#e74c3c';
      default:
        return '#3498db';
    }
  };
  
  const markerId = `arrow-${connection.id}`;
  
  return (
    <div className={`connection-line ${connection.type === 'true' ? 'branch-true' : connection.type === 'false' ? 'branch-false' : ''}`}>
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          overflow: 'visible'
        }}
      >
        <defs>
          <marker
            id={markerId}
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path
              d="M0,0 L0,6 L9,3 z"
              fill={getStrokeColor()}
            />
          </marker>
        </defs>
        <path
          d={pathData}
          stroke={getStrokeColor()}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          markerEnd={`url(#${markerId})`}
        />
      </svg>
    </div>
  );
};

export default ConnectionLine;