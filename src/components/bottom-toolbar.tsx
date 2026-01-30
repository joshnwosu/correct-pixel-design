import {
  Undo2,
  Redo2,
  Target,
  Copy,
  Bell,
  Box,
  Group,
  Layers,
  EyeOff,
  Trash2,
  Palette,
  Play,
  Zap,
} from 'lucide-react';
import { useCanvasStore } from '../store/canvas-store';

type BottomToolbarProps = {
  onToggleColorPanel: () => void;
};

const BottomToolbar = ({ onToggleColorPanel }: BottomToolbarProps) => {
  const { undo, redo, duplicateObject, deleteObject, groupObjects, canvas } =
    useCanvasStore();

  const handleHide = () => {
    if (!canvas) return;
    const active = canvas.getActiveObject();
    if (active) {
      active.visible = !active.visible;
      canvas.renderAll();
    }
  };

  const colorSwatches = ['#ff4444', '#ff8833', '#ffeb3b', '#4caf50', '#00bcd4'];

  return (
    <div className='flex items-center justify-between px-4 py-3 bg-[#1f1f1f] border-t border-[#333] h-[70px]'>
      {/* Left Section */}
      <div className='flex gap-2'>
        <button
          onClick={undo}
          className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'
        >
          <Undo2 size={20} />
          <span>Undo</span>
        </button>
        <button
          onClick={redo}
          className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'
        >
          <Redo2 size={20} />
          <span>Redo</span>
        </button>
      </div>

      {/* Center Section */}
      <div className='flex gap-2'>
        <button className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'>
          <Target size={20} />
          <span>Snap</span>
        </button>
        <button
          onClick={duplicateObject}
          className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'
        >
          <Copy size={20} />
          <span>Duplicate</span>
        </button>
        <button className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'>
          <Bell size={20} />
          <span>Boolean</span>
        </button>
        <button className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'>
          <Box size={20} />
          <span>Loose</span>
        </button>
        <button
          onClick={groupObjects}
          className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'
        >
          <Group size={20} />
          <span>Group</span>
        </button>
        <button className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'>
          <Layers size={20} />
          <span>Studs</span>
        </button>
        <button
          onClick={handleHide}
          className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'
        >
          <EyeOff size={20} />
          <span>Hide</span>
        </button>
        <button
          onClick={deleteObject}
          className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'
        >
          <Trash2 size={20} />
          <span>Delete</span>
        </button>
      </div>

      {/* Right Section */}
      <div className='flex gap-2'>
        <div className='flex items-center gap-1.5 bg-[#2a2a2a] px-3 py-2 rounded-lg'>
          {colorSwatches.map((color, index) => (
            <button
              key={index}
              className='w-7 h-7 rounded-full border-2 border-transparent hover:border-white/30 hover:scale-110 transition-all'
              style={{ backgroundColor: color }}
              onClick={() => useCanvasStore.getState().changeColor(color)}
            />
          ))}
          <button
            onClick={onToggleColorPanel}
            className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:text-white transition-colors text-[10px] font-medium'
          >
            <Palette size={20} />
            <span>Color</span>
          </button>
        </div>

        <button className='flex flex-col items-center gap-1 px-4 py-2 bg-[#8b5cf6] hover:bg-[#9f7aea] text-white rounded-md transition-colors text-[10px] font-medium'>
          <Play size={20} />
          <span>Play</span>
        </button>
        <button className='flex flex-col items-center gap-1 px-3 py-2 text-[#a0a0a0] hover:bg-[#2a2a2a] hover:text-white rounded-md transition-colors text-[10px] font-medium'>
          <Zap size={20} />
          <span>Action</span>
        </button>
      </div>
    </div>
  );
};

export default BottomToolbar;
