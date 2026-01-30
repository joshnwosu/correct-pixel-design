// src/components/TopToolbar.tsx

import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  MousePointer2,
  Pencil,
  Plus,
  Edit3,
  Share2,
  Save,
} from 'lucide-react';
import { useCanvasStore } from '../store/canvas-store';

interface TopToolbarProps {
  showAddMenu: boolean;
  setShowAddMenu: (show: boolean) => void;
}

type ToolType = 'select' | 'draw' | 'add';

const TopToolbar: React.FC<TopToolbarProps> = ({
  showAddMenu,
  setShowAddMenu,
}) => {
  const [activeTool, setActiveTool] = useState<ToolType>('select');
  const canvas = useCanvasStore((state) => state.canvas);

  const handleToolChange = (tool: ToolType) => {
    setActiveTool(tool);
    if (!canvas) return;

    if (tool === 'draw') {
      canvas.isDrawingMode = true;
      if (canvas.freeDrawingBrush) {
        canvas.freeDrawingBrush.width = 5;
        canvas.freeDrawingBrush.color = '#000000';
      }
    } else if (tool === 'select') {
      canvas.isDrawingMode = false;
    }
  };

  const handleNew = () => {
    if (window.confirm('Create a new project? Current work will be cleared.')) {
      if (canvas) {
        canvas.clear();
        canvas.backgroundColor = '#ffffff';
        canvas.renderAll();
      }
    }
  };

  const handleShare = () => {
    if (!canvas) return;
    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 1, // Required in Fabric.js v6+
    });
    const link = document.createElement('a');
    link.download = 'design.png';
    link.href = dataURL;
    link.click();
  };

  const handleSave = () => {
    if (!canvas) return;
    const json = JSON.stringify(canvas.toJSON());
    const blob = new Blob([json], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = 'project.json';
    link.href = URL.createObjectURL(blob);
    link.click();
  };

  return (
    <div className='flex items-center justify-between px-4 py-3 bg-[#1f1f1f] border-b border-[#333] h-[60px]'>
      <div className='flex items-center gap-4'>
        <button
          onClick={() => window.history.back()}
          className='flex items-center gap-2 px-3 py-2 hover:bg-[#2a2a2a] rounded-md transition-colors text-sm'
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <button className='flex items-center gap-2 px-3 py-2 hover:bg-[#2a2a2a] rounded-md transition-colors text-sm font-medium'>
          Lucky Turtle
          <ChevronDown size={14} />
        </button>
      </div>

      <div className='absolute left-1/2 transform -translate-x-1/2 flex gap-1'>
        <button
          onClick={() => handleToolChange('select')}
          className={`flex flex-col items-center gap-1 px-5 py-2.5 rounded-md transition-colors text-xs font-medium ${
            activeTool === 'select'
              ? 'bg-[#2a2a2a] text-white'
              : 'text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white'
          }`}
        >
          <MousePointer2 size={20} />
          <span>Select</span>
        </button>

        <button
          onClick={() => handleToolChange('draw')}
          className={`flex flex-col items-center gap-1 px-5 py-2.5 rounded-md transition-colors text-xs font-medium ${
            activeTool === 'draw'
              ? 'bg-[#2a2a2a] text-white'
              : 'text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white'
          }`}
        >
          <Pencil size={20} />
          <span>Draw</span>
        </button>

        <button
          onClick={() => {
            setShowAddMenu(!showAddMenu);
            setActiveTool('add');
          }}
          className={`flex flex-col items-center gap-1 px-5 py-2.5 rounded-md transition-colors text-xs font-medium ${
            activeTool === 'add'
              ? 'bg-[#2a2a2a] text-white'
              : 'text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white'
          }`}
        >
          <Plus size={20} />
          <span>Add</span>
        </button>
      </div>

      <div className='flex gap-2'>
        <button
          onClick={handleNew}
          className='flex flex-col items-center gap-1 px-4 py-2.5 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-xs font-medium'
        >
          <Edit3 size={20} />
          <span>New</span>
        </button>

        <button
          onClick={handleShare}
          className='flex flex-col items-center gap-1 px-4 py-2.5 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-xs font-medium'
        >
          <Share2 size={20} />
          <span>Share</span>
        </button>

        <button
          onClick={handleSave}
          className='flex flex-col items-center gap-1 px-4 py-2.5 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-xs font-medium'
        >
          <Save size={20} />
          <span>Save</span>
        </button>
      </div>
    </div>
  );
};

export default TopToolbar;
