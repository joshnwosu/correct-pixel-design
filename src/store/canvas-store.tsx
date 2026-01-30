// src/store/canvasStore.ts

import { create } from 'zustand';
import * as fabric from 'fabric';
import { type CanvasStore } from '../types/canvas.types';

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  canvas: null,
  selectedObject: null,
  history: [],
  historyStep: 0,
  isRedoing: false,
  zoom: 100,

  setCanvas: (canvas: fabric.Canvas) => set({ canvas }),

  setSelectedObject: (obj: fabric.Object | null) =>
    set({ selectedObject: obj }),

  saveState: () => {
    const { canvas, isRedoing, history, historyStep } = get();
    if (!canvas || isRedoing) return;

    const json = JSON.stringify(canvas.toJSON());
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(json);
    set({
      history: newHistory,
      historyStep: newHistory.length - 1,
    });
  },

  undo: () => {
    const { canvas, history, historyStep } = get();
    if (historyStep > 0 && canvas) {
      const newStep = historyStep - 1;
      set({ historyStep: newStep, isRedoing: true });
      canvas.loadFromJSON(history[newStep], () => {
        canvas.renderAll();
        set({ isRedoing: false });
      });
    }
  },

  redo: () => {
    const { canvas, history, historyStep } = get();
    if (historyStep < history.length - 1 && canvas) {
      const newStep = historyStep + 1;
      set({ historyStep: newStep, isRedoing: true });
      canvas.loadFromJSON(history[newStep], () => {
        canvas.renderAll();
        set({ isRedoing: false });
      });
    }
  },

  setZoom: (zoom: number) => set({ zoom }),

  changeColor: (color: string) => {
    const { canvas, selectedObject } = get();
    if (selectedObject && canvas) {
      selectedObject.set('fill', color);
      canvas.renderAll();
      get().saveState();
    }
  },

  deleteObject: () => {
    const { canvas } = get();
    if (!canvas) return;

    const activeObjects = canvas.getActiveObjects();
    if (activeObjects.length) {
      activeObjects.forEach((obj) => canvas.remove(obj));
      canvas.discardActiveObject();
      canvas.renderAll();
      get().saveState();
    }
  },

  duplicateObject: () => {
    const { canvas, selectedObject } = get();
    if (selectedObject && canvas) {
      // Fabric.js v6+ uses Promise-based clone() instead of callback
      selectedObject.clone().then((cloned: fabric.Object) => {
        cloned.set({
          left: (cloned.left || 0) + 20,
          top: (cloned.top || 0) + 20,
        });
        canvas.add(cloned);
        canvas.setActiveObject(cloned);
        canvas.renderAll();
        get().saveState();
      });
    }
  },

  groupObjects: () => {
    const { canvas } = get();
    if (!canvas) return;

    const activeObjects = canvas.getActiveObjects();
    if (activeObjects.length > 1) {
      const group = new fabric.Group(activeObjects);
      activeObjects.forEach((obj) => canvas.remove(obj));
      canvas.add(group);
      canvas.setActiveObject(group);
      canvas.renderAll();
      get().saveState();
    }
  },
}));
