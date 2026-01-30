import  { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { useCanvasStore } from '../store/canvas-store';

interface RightPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const RightPanel = ({ isOpen, onClose }: RightPanelProps) => {
  const [activeTab, setActiveTab] = useState('grid');
  const [opacity, setOpacity] = useState(100);
  const changeColor = useCanvasStore((state) => state.changeColor);
  const canvas = useCanvasStore((state) => state.canvas);
  const selectedObject = useCanvasStore((state) => state.selectedObject);

  const colors = [
    // Grays
    '#f5f5f5',
    '#e0e0e0',
    '#bdbdbd',
    '#9e9e9e',
    '#757575',
    '#616161',
    '#424242',
    '#303030',
    '#212121',
    '#000000',
    // Blues
    '#e3f2fd',
    '#90caf9',
    '#64b5f6',
    '#42a5f5',
    '#2196f3',
    '#1e88e5',
    '#1976d2',
    '#1565c0',
    '#0d47a1',
    '#0a3d91',
    // Purples
    '#f3e5f5',
    '#ce93d8',
    '#ba68c8',
    '#ab47bc',
    '#9c27b0',
    '#8e24aa',
    '#7b1fa2',
    '#6a1b9a',
    '#4a148c',
    '#38116e',
    // Pinks
    '#fce4ec',
    '#f48fb1',
    '#f06292',
    '#ec407a',
    '#e91e63',
    '#d81b60',
    '#c2185b',
    '#ad1457',
    '#880e4f',
    '#6b0b3e',
    // Reds
    '#ffebee',
    '#ef9a9a',
    '#e57373',
    '#ef5350',
    '#f44336',
    '#e53935',
    '#d32f2f',
    '#c62828',
    '#b71c1c',
    '#8b1515',
    // Oranges
    '#fff3e0',
    '#ffcc80',
    '#ffb74d',
    '#ffa726',
    '#ff9800',
    '#fb8c00',
    '#f57c00',
    '#ef6c00',
    '#e65100',
    '#b54000',
    // Yellows
    '#fffde7',
    '#fff59d',
    '#fff176',
    '#ffee58',
    '#ffeb3b',
    '#fdd835',
    '#fbc02d',
    '#f9a825',
    '#f57f17',
    '#c06412',
    // Greens
    '#e8f5e9',
    '#a5d6a7',
    '#81c784',
    '#66bb6a',
    '#4caf50',
    '#43a047',
    '#388e3c',
    '#2e7d32',
    '#1b5e20',
    '#155018',
    // Cyans
    '#e0f7fa',
    '#80deea',
    '#4dd0e1',
    '#26c6da',
    '#00bcd4',
    '#00acc1',
    '#0097a7',
    '#00838f',
    '#006064',
    '#004d52',
    // Light Blues
    '#e1f5fe',
    '#81d4fa',
    '#4fc3f7',
    '#29b6f6',
    '#03a9f4',
    '#039be5',
    '#0288d1',
    '#0277bd',
    '#01579b',
    '#01447a',
  ];

  const recentColors = [
    '#8b5cf6',
    '#f5deb3',
    '#90ee90',
    '#dde66d',
    '#ffb6c1',
    '#ff4444',
    '#87ceeb',
    '#ff69b4',
    '#4dd0e1',
    '#5c6bc0',
  ];

  const handleOpacityChange = (value: number): void => {
    setOpacity(value);
    if (selectedObject && canvas) {
      selectedObject.set('opacity', value / 100);
      canvas.renderAll();
    }
  };

  if (!isOpen) return null;

  return (
    <div className='w-80 bg-[#1f1f1f] border-l border-[#333] flex flex-col'>
      {/* Header */}
      <div className='flex items-center justify-between px-5 py-4 border-b border-[#333]'>
        <h3 className='text-[15px] font-semibold'>Colors</h3>
        <button
          onClick={onClose}
          className='p-1 hover:bg-[#2a2a2a] rounded transition-colors'
        >
          <X size={20} className='text-[#a0a0a0]' />
        </button>
      </div>

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-5'>
        {/* Tabs */}
        <div className='flex gap-1 mb-5 bg-[#1a1a1a] rounded-lg p-1'>
          <button
            onClick={() => setActiveTab('grid')}
            className={`flex-1 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'grid'
                ? 'bg-[#1f1f1f] text-white'
                : 'text-[#a0a0a0] hover:text-white'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setActiveTab('spectrum')}
            className={`flex-1 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'spectrum'
                ? 'bg-[#1f1f1f] text-white'
                : 'text-[#a0a0a0] hover:text-white'
            }`}
          >
            Spectrum
          </button>
          <button
            onClick={() => setActiveTab('sliders')}
            className={`flex-1 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              activeTab === 'sliders'
                ? 'bg-[#1f1f1f] text-white'
                : 'text-[#a0a0a0] hover:text-white'
            }`}
          >
            Sliders
          </button>
        </div>

        {/* Color Grid */}
        <div className='grid grid-cols-10 gap-1.5 mb-6'>
          {colors.map((color, index) => (
            <button
              key={index}
              onClick={() => changeColor(color)}
              className='aspect-square rounded-md cursor-pointer border-2 border-transparent hover:border-white/20 hover:scale-110 transition-all'
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        {/* Opacity */}
        <div className='mb-6'>
          <label className='block text-[11px] font-semibold text-[#a0a0a0] uppercase tracking-wide mb-3'>
            Opacity
          </label>
          <div
            className='relative h-10 rounded-lg mb-2'
            style={{
              background:
                'linear-gradient(90deg, rgba(139, 92, 246, 0) 0%, rgba(139, 92, 246, 0.5) 50%, rgba(139, 92, 246, 1) 100%)',
            }}
          >
            <input
              type='range'
              min='0'
              max='100'
              value={opacity}
              onChange={(e) => handleOpacityChange(Number(e.target.value))}
              className='absolute inset-0 w-full h-full opacity-0 cursor-pointer'
            />
            <div
              className='absolute top-1/2 w-6 h-6 bg-white rounded-full shadow-lg -translate-y-1/2 pointer-events-none'
              style={{
                left: `${opacity}%`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          </div>
          <div className='text-right text-sm font-semibold'>{opacity}%</div>
        </div>

        {/* Recent Colors */}
        <div>
          <label className='block text-[11px] font-semibold text-[#a0a0a0] uppercase tracking-wide mb-3'>
            Recent Colors
          </label>
          <div className='flex flex-wrap gap-2'>
            {recentColors.map((color, index) => (
              <button
                key={index}
                onClick={() => changeColor(color)}
                className='w-12 h-12 rounded-lg cursor-pointer border-2 border-transparent hover:border-white/20 hover:scale-105 transition-all'
                style={{ backgroundColor: color }}
              />
            ))}
            <button className='w-12 h-12 rounded-lg border-2 border-dashed border-[#333] hover:border-[#a0a0a0] flex items-center justify-center text-[#a0a0a0] hover:text-white transition-colors'>
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
