# 🎯 Workflow Builder Demo Guide

## 🚀 How to Use the Application

### 1. **Starting the Application**
- The app is running at: http://localhost:3000
- You'll see a clean interface with:
  - Header with Save, Undo, Redo buttons
  - Left sidebar with node types
  - Main canvas with a "Start" node

### 2. **Adding Nodes (Drag & Drop)**
- **Drag** any node type from the left sidebar
- **Drop** it anywhere on the canvas
- Three node types available:
  - 🔵 **Action** (Blue) - Single step/task
  - 🟠 **Branch** (Orange) - Decision point  
  - 🔴 **End** (Red) - Final step

### 3. **Connecting Nodes**
- Click on **connection points** (small circles) on nodes
- **Action/Start nodes**: Blue dot at bottom
- **Branch nodes**: Green dot (True) and Red dot (False) on sides
- **End nodes**: No output connections
- A menu will appear to add connected nodes

### 4. **Editing Nodes**
- **Double-click** any node to edit its title
- **Right-click** for context menu (Edit/Delete)
- **Click** to select nodes (blue border appears)

### 5. **Moving Nodes**
- **Click and drag** any node to reposition it
- Connections automatically update

### 6. **Keyboard Shortcuts**
- `Ctrl+Z` - Undo
- `Ctrl+Y` - Redo  
- `Ctrl+S` - Save workflow
- `Delete` - Delete selected node
- `Escape` - Close menus

### 7. **Saving Workflows**
- Click **"Save Workflow"** button
- Downloads JSON file with complete workflow data
- Includes all nodes, connections, and metadata

## 🎨 **Visual Features**

### Node Types & Colors
- **Start Node**: Blue gradient, always present
- **Action Node**: Blue gradient, single output
- **Branch Node**: Orange gradient, True/False outputs
- **End Node**: Red gradient, circular, no outputs

### Connection Lines
- **Default connections**: Blue curved lines
- **True branch**: Green curved lines
- **False branch**: Red curved lines
- **Arrows**: Show direction of flow

### Interactive Elements
- **Hover effects**: Nodes lift up on hover
- **Selection**: Blue border around selected nodes
- **Drag feedback**: Visual feedback during dragging
- **Grid background**: Helps with alignment

## 🧪 **Testing the Features**

### Basic Workflow Creation
1. Drag an **Action** node to canvas
2. Click the **blue connection point** on Start node
3. Select "Add Action" from menu
4. Drag a **Branch** node to canvas
5. Connect Action to Branch
6. Add **End** nodes to both True/False branches

### Advanced Features
1. **Edit node titles**: Double-click any node
2. **Delete nodes**: Right-click → Delete
3. **Undo changes**: Ctrl+Z
4. **Save workflow**: Ctrl+S
5. **Move nodes**: Drag to reposition

## ✅ **Assignment Requirements Verified**

### Core Requirements ✅
- ✅ React functional components with Hooks
- ✅ Three distinct node types (Action, Branch, End)
- ✅ Visual workflow canvas with connections
- ✅ Add nodes after existing non-End nodes
- ✅ Delete nodes with proper reconnection
- ✅ Edit node properties (titles)

### Bonus Features ✅
- ✅ Save/Load system (JSON export)
- ✅ Undo/Redo functionality
- ✅ Interactive node creation menus

### Technology Stack ✅
- ✅ React 18 with functional components
- ✅ JavaScript ES6+ (no TypeScript needed)
- ✅ No UI libraries (pure CSS)
- ✅ No animation libraries (CSS transitions)
- ✅ No workflow libraries (custom implementation)

## 🎯 **Ready for Submission!**

This React Workflow Builder demonstrates:
- **Professional React development** with modern hooks
- **Complex state management** with custom hooks
- **Interactive UI/UX** with drag & drop
- **Clean code architecture** with modular components
- **Complete feature implementation** meeting all requirements

**The application is fully functional and ready for your company assignment submission!** 🚀