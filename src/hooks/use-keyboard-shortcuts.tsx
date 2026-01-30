import { useEffect } from 'react';
import { useCanvasStore } from '../store/canvas-store';
import * as fabric from 'fabric';

export const useKeyboardShortcuts = () => {
  const {
    canvas,
    undo,
    redo,
    duplicateObject,
    deleteObject,
    groupObjects,
    saveState,
  } = useCanvasStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (!canvas) return;

      // Check if editing text
      const activeObj = canvas.getActiveObject();
      const isEditingText =
        activeObj &&
        activeObj.type === 'i-text' &&
        (activeObj as fabric.IText).isEditing;

      // Ctrl+Z for undo
      if (e.ctrlKey && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      // Ctrl+Y or Ctrl+Shift+Z for redo
      if (
        (e.ctrlKey && e.key === 'y') ||
        (e.ctrlKey && e.shiftKey && e.key === 'z')
      ) {
        e.preventDefault();
        redo();
      }

      // Ctrl+D for duplicate
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        duplicateObject();
      }

      // Delete or Backspace for delete
      if ((e.key === 'Delete' || e.key === 'Backspace') && !isEditingText) {
        e.preventDefault();
        deleteObject();
      }

      // Ctrl+G for group
      if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        groupObjects();
      }

      // Shape shortcuts (when not editing text)
      if (!isEditingText) {
        switch (e.key.toLowerCase()) {
          case 'r':
            e.preventDefault();
            addRectangle(canvas, saveState);
            break;
          case 'c':
            e.preventDefault();
            addCircle(canvas, saveState);
            break;
          case 't':
            e.preventDefault();
            addTriangle(canvas, saveState);
            break;
          case 'x':
            e.preventDefault();
            addText(canvas, saveState);
            break;
          case 'l':
            e.preventDefault();
            addLine(canvas, saveState);
            break;
          case 's':
            e.preventDefault();
            addStar(canvas, saveState);
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [
    canvas,
    undo,
    redo,
    duplicateObject,
    deleteObject,
    groupObjects,
    saveState,
  ]);
};

// Helper functions for adding shapes
interface FabricCanvas extends fabric.Canvas {}
interface SaveStateFunction {
  (): void;
}

const addRectangle = (canvas: FabricCanvas, saveState: SaveStateFunction): void => {
  const rect = new fabric.Rect({
    left: 100,
    top: 100,
    width: 150,
    height: 100,
    fill: '#2196f3',
    stroke: '#1976d2',
    strokeWidth: 2,
  });
  canvas.add(rect);
  canvas.setActiveObject(rect);
  canvas.renderAll();
  saveState();
};

const addCircle = (canvas: FabricCanvas, saveState: SaveStateFunction): void => {
  const circle = new fabric.Circle({
    left: 150,
    top: 150,
    radius: 60,
    fill: '#4caf50',
    stroke: '#388e3c',
    strokeWidth: 2,
  });
  canvas.add(circle);
  canvas.setActiveObject(circle);
  canvas.renderAll();
  saveState();
};

const addTriangle = (canvas: FabricCanvas, saveState: SaveStateFunction): void => {
  const triangle = new fabric.Triangle({
    left: 200,
    top: 200,
    width: 100,
    height: 100,
    fill: '#ff9800',
    stroke: '#f57c00',
    strokeWidth: 2,
  });
  canvas.add(triangle);
  canvas.setActiveObject(triangle);
  canvas.renderAll();
  saveState();
};

const addLine = (canvas: FabricCanvas, saveState: SaveStateFunction): void => {
  const line = new fabric.Line([50, 50, 200, 50], {
    stroke: '#333',
    strokeWidth: 3,
    left: 150,
    top: 150,
  });
  canvas.add(line);
  canvas.setActiveObject(line);
  canvas.renderAll();
  saveState();
};

const addText = (canvas: FabricCanvas, saveState: SaveStateFunction): void => {
  const text = new fabric.IText('Double click to edit', {
    left: 150,
    top: 150,
    fontSize: 24,
    fill: '#333',
    fontFamily: 'DM Sans',
  });
  canvas.add(text);
  canvas.setActiveObject(text);
  canvas.renderAll();
  saveState();
};

const addStar = (canvas: FabricCanvas, saveState: SaveStateFunction): void => {
  const star = new fabric.Polygon(
    [
      { x: 50, y: 0 },
      { x: 61, y: 35 },
      { x: 98, y: 35 },
      { x: 68, y: 57 },
      { x: 79, y: 91 },
      { x: 50, y: 70 },
      { x: 21, y: 91 },
      { x: 32, y: 57 },
      { x: 2, y: 35 },
      { x: 39, y: 35 },
    ],
    {
      left: 150,
      top: 150,
      fill: '#ffeb3b',
      stroke: '#fbc02d',
      strokeWidth: 2,
    },
  );
  canvas.add(star);
  canvas.setActiveObject(star);
  canvas.renderAll();
  saveState();
};
