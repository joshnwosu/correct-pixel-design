// src/types/canvas.types.ts

import * as fabric from 'fabric';

export interface CanvasState {
  canvas: fabric.Canvas | null;
  selectedObject: fabric.Object | null;
  history: string[];
  historyStep: number;
  isRedoing: boolean;
  zoom: number;
}

export interface CanvasActions {
  setCanvas: (canvas: fabric.Canvas) => void;
  setSelectedObject: (obj: fabric.Object | null) => void;
  saveState: () => void;
  undo: () => void;
  redo: () => void;
  setZoom: (zoom: number) => void;
  changeColor: (color: string) => void;
  deleteObject: () => void;
  duplicateObject: () => void;
  groupObjects: () => void;
}

export type CanvasStore = CanvasState & CanvasActions;
