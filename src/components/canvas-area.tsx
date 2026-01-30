import { useEffect, useRef } from 'react';
import * as fabric from 'fabric';
import { Plus, Minus } from 'lucide-react';
import { useCanvasStore } from '../store/canvas-store';

const CanvasArea = () => {
  const canvasRef = useRef(null);
  const { setCanvas, setSelectedObject, saveState, zoom, setZoom } =
    useCanvasStore();

  useEffect(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff',
    });

    // Add sample object
    const rect = new fabric.Rect({
      left: 300,
      top: 200,
      width: 200,
      height: 250,
      fill: '#87CEEB',
      stroke: '#4682B4',
      strokeWidth: 3,
      rx: 20,
      ry: 20,
    });
    fabricCanvas.add(rect);

    // Event handlers
    fabricCanvas.on('selection:created', (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    fabricCanvas.on('selection:updated', (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    fabricCanvas.on('selection:cleared', () => {
      setSelectedObject(null);
    });

    fabricCanvas.on('object:modified', () => {
      saveState();
    });

    fabricCanvas.on('object:added', () => {
      saveState();
    });

    fabricCanvas.on('object:removed', () => {
      saveState();
    });

    setCanvas(fabricCanvas);
    saveState();

    return () => {
      fabricCanvas.dispose();
    };
  }, []);

  const handleZoomIn = () => {
    const canvas = useCanvasStore.getState().canvas;
    if (canvas) {
      const currentZoom = canvas.getZoom();
      const newZoom = currentZoom * 1.1;
      canvas.setZoom(newZoom);
      setZoom(Math.round(newZoom * 100));
    }
  };

  const handleZoomOut = () => {
    const canvas = useCanvasStore.getState().canvas;
    if (canvas) {
      const currentZoom = canvas.getZoom();
      const newZoom = currentZoom / 1.1;
      canvas.setZoom(newZoom);
      setZoom(Math.round(newZoom * 100));
    }
  };

  return (
    <div className='flex-1 flex items-center justify-center bg-[#0a0a0a] relative overflow-hidden'>
      <div className='relative shadow-2xl'>
        <canvas ref={canvasRef} />
      </div>

      {/* Zoom Controls */}
      <div className='absolute bottom-5 right-5 flex items-center gap-2 bg-[#1f1f1f] px-2 py-2 rounded-lg border border-[#333]'>
        <button
          onClick={handleZoomOut}
          className='w-8 h-8 flex items-center justify-center hover:bg-[#2a2a2a] rounded transition-colors'
        >
          <Minus size={16} />
        </button>
        <div className='px-2 text-xs font-medium text-[#a0a0a0]'>{zoom}%</div>
        <button
          onClick={handleZoomIn}
          className='w-8 h-8 flex items-center justify-center hover:bg-[#2a2a2a] rounded transition-colors'
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};

export default CanvasArea;
