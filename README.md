# Workflow Builder - React Professional Edition

A sophisticated, interactive workflow builder application built with **React 18** using **functional components and Hooks**. This application allows users to create, edit, and manage complex workflow diagrams with an intuitive drag-and-drop interface, meeting all assignment requirements.

## 🚀 Features

### Core Functionality
- **Visual Workflow Canvas**: Interactive canvas with grid background for precise node placement
- **Three Node Types**:
  - **Action Nodes**: Single step/task execution (blue gradient)
  - **Branch Nodes**: Decision points with True/False paths (orange gradient)  
  - **End Nodes**: Workflow termination points (red gradient)
- **Dynamic Connections**: Visual connection lines with curved SVG paths and directional arrows
- **Drag & Drop**: Intuitive node creation from palette and repositioning

### Advanced Features (Bonus Points)
- **Save/Load System**: Export workflow as JSON with complete metadata
- **Undo/Redo Functionality**: Full history management with keyboard shortcuts
- **Interactive Node Creation**: Context-sensitive UI for adding connected nodes
- **Node Editing**: Double-click or context menu to edit node titles
- **Smart Deletion**: Automatic reconnection of parent-child relationships when nodes are deleted
- **Context Menus**: Right-click functionality for node operations
- **Keyboard Shortcuts**: Professional keyboard navigation (Ctrl+Z, Ctrl+Y, Ctrl+S, Delete, Escape)

### User Experience
- **Professional UI**: Modern, clean interface with smooth CSS transitions
- **Responsive Design**: Optimized for different screen sizes
- **Visual Feedback**: Hover effects, selection states, and smooth animations
- **Connection Points**: Clear visual indicators for node connections
- **Branch Visualization**: Color-coded True (green) and False (red) branches

## 🛠️ Technology Stack (Assignment Compliant)

- **React 18**: Functional components with Hooks (useState, useCallback, useRef, useEffect)
- **JavaScript ES6+**: Modern JavaScript features and patterns
- **No UI Libraries**: Pure CSS styling (no Material UI, Chakra, Shadcn)
- **No Animation Libraries**: CSS transitions and native JavaScript animations only
- **No Workflow Libraries**: Custom implementation without React Flow, GoJS, or joint.js
- **SVG Graphics**: Scalable connection lines and arrows
- **Custom Hooks**: Modular state management and keyboard shortcuts

## 📁 Project Structure

```
workflow-builder-react/
├── public/
│   └── index.html          # React app entry point
├── src/
│   ├── components/         # React components
│   │   ├── Header.js       # App header with controls
│   │   ├── Sidebar.js      # Node palette sidebar
│   │   ├── WorkflowCanvas.js # Main canvas component
│   │   ├── WorkflowNode.js # Individual node component
│   │   ├── ConnectionLine.js # SVG connection lines
│   │   ├── ContextMenu.js  # Right-click context menu
│   │   ├── EditModal.js    # Node editing modal
│   │   └── AddNodeMenu.js  # Add node menu
│   ├── hooks/              # Custom React hooks
│   │   ├── useWorkflowState.js # Main state management
│   │   └── useKeyboardShortcuts.js # Keyboard handling
│   ├── App.js              # Main App component
│   ├── index.js            # React DOM entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm (or yarn)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation
1. Clone or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser
5. Start building workflows immediately!

### Usage

#### Creating Nodes
1. **Drag from Palette**: Drag node types from the left sidebar to the canvas
2. **Connection Points**: Click on connection points to add connected nodes
3. **Context Menu**: Right-click on canvas areas for additional options

#### Editing Workflows
- **Select Nodes**: Click on any node to select it
- **Edit Titles**: Right-click → "Edit Node" or double-click
- **Delete Nodes**: Right-click → "Delete Node" or press Delete key
- **Move Nodes**: Drag nodes to reposition them

#### Keyboard Shortcuts
- `Ctrl+Z` / `Cmd+Z`: Undo
- `Ctrl+Y` / `Cmd+Y` / `Ctrl+Shift+Z`: Redo
- `Ctrl+S` / `Cmd+S`: Save workflow
- `Delete`: Delete selected node
- `Escape`: Close menus/modals

## 🎯 Assignment Requirements Compliance

### ✅ Core Requirements Met
- [x] Single-page application
- [x] Visual workflow builder interface
- [x] Initial "Start" node
- [x] Three distinct node types (Action, Branch, End)
- [x] Visual connection points and lines
- [x] Proper node layout and organization

### ✅ Interaction & Editing
- [x] Add new nodes after existing non-End nodes
- [x] Action nodes: Single child insertion
- [x] Branch nodes: Multiple outgoing connections (True/False)
- [x] Delete nodes with automatic reconnection logic
- [x] Edit node properties (titles/labels)

### ✅ Technology Stack Compliance
- [x] **React**: Functional components with Hooks (useState, useCallback, useRef, useEffect)
- [x] **JavaScript**: Modern ES6+ features and patterns
- [x] **No UI libraries**: Pure CSS styling (no Material UI, Chakra, Shadcn)
- [x] **No animation libraries**: CSS transitions only
- [x] **No specialized workflow libraries**: Custom implementation
- [x] **Component Architecture**: Modular and reusable React components
- [x] **State Management**: Custom hooks for workflow state
- [x] **Modern JavaScript**: Functional programming patterns

### ✅ Bonus Features Implemented
- [x] **Save/Load**: Complete workflow export as JSON
- [x] **Undo/Redo**: Full history management system
- [x] **Interactive Node Creation**: Context-sensitive UI for adding nodes

## 🎨 Design Highlights

### Visual Design
- **Professional Color Scheme**: Blue, orange, and red gradients for different node types
- **Smooth Animations**: CSS transitions for all interactions
- **Grid Background**: Subtle dot grid for precise alignment
- **Modern Typography**: Clean, readable fonts throughout

### User Experience
- **Intuitive Controls**: Familiar drag-and-drop interactions
- **Visual Feedback**: Clear hover states and selection indicators
- **Responsive Layout**: Adapts to different screen sizes
- **Accessibility**: Keyboard navigation and clear visual hierarchy

## 🔧 Technical Implementation

### React Architecture
- **Functional Components**: All components use React Hooks
- **Custom Hooks**: `useWorkflowState` for state management, `useKeyboardShortcuts` for keyboard handling
- **Component Composition**: Modular design with clear separation of concerns
- **Event Handling**: Comprehensive event system with React patterns

### State Management
- **useState**: Component-level state management
- **useCallback**: Optimized event handlers and functions
- **useRef**: DOM references and mutable values
- **Custom Hooks**: Centralized workflow state logic

### Performance
- **Efficient Rendering**: Minimal re-renders with proper dependency arrays
- **Memory Management**: Proper cleanup of event listeners
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Optimized Algorithms**: Efficient connection routing and node management

## 📊 Data Structure

### Node Object
```javascript
{
  id: "unique_identifier",
  type: "action|branch|end",
  title: "Node Display Name",
  x: 300,
  y: 150,
  connections: [
    {
      targetId: "connected_node_id",
      type: "default|true|false"
    }
  ]
}
```

### Connection Object
```javascript
{
  id: "from-to-type",
  from: "source_node_id",
  to: "target_node_id",
  type: "default|true|false"
}
```

## 🚀 Deployment

### Local Development
Simply open `index.html` in any modern web browser.

### Web Hosting
Deploy the built application to any hosting platform:
- GitHub Pages
- Netlify  
- Vercel
- Traditional web hosting

### Build and Deploy Commands
```bash
# Build for production
npm run build

# Deploy to GitHub Pages (after setting up gh-pages)
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d build"
npm run deploy

# Deploy to Netlify
# Drag and drop the 'build' folder to Netlify dashboard

# Deploy to Vercel
npx vercel --prod
```

## 🤝 Contributing

This is a professional assignment submission. For educational purposes:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for educational and assignment purposes. All rights reserved.

## 👨‍💻 Author

Created as a Frontend Intern Take-Home Assignment demonstrating:
- Advanced JavaScript programming
- Modern CSS techniques
- User experience design
- Professional code organization
- Complete feature implementation

---

**Note**: This application demonstrates professional-level frontend development skills including data modeling, component architecture, state management, and user experience design as required by the assignment specifications.