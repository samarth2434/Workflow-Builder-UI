import { useEffect } from 'react';

export const useKeyboardShortcuts = ({ 
  onUndo, 
  onRedo, 
  onSave, 
  onDelete, 
  onEscape 
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Handle Ctrl/Cmd + key combinations
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'z':
            e.preventDefault();
            if (e.shiftKey) {
              onRedo?.();
            } else {
              onUndo?.();
            }
            break;
          case 'y':
            e.preventDefault();
            onRedo?.();
            break;
          case 's':
            e.preventDefault();
            onSave?.();
            break;
          default:
            break;
        }
      }

      // Handle other keys
      switch (e.key) {
        case 'Delete':
        case 'Backspace':
          onDelete?.();
          break;
        case 'Escape':
          onEscape?.();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onUndo, onRedo, onSave, onDelete, onEscape]);
};