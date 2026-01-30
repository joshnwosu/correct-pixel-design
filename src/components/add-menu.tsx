import React, { useEffect, useRef } from 'react';
import {
  Square,
  Circle,
  Triangle,
  Minus,
  Type,
  Star,
  Image,
} from 'lucide-react';
import { useCanvasStore } from '../store/canvas-store';
import * as fabric from 'fabric';

type MenuItem = {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  shortcut: string;
  action: () => void;
};

interface AddMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddMenu: React.FC<AddMenuProps> = ({ isOpen, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const canvas = useCanvasStore((state) => state.canvas);
  const saveState = useCanvasStore((state) => state.saveState);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const addRectangle = () => {
    if (!canvas) return;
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
    onClose();
  };

  const addCircle = () => {
    if (!canvas) return;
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
    onClose();
  };

  const addTriangle = () => {
    if (!canvas) return;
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
    onClose();
  };

  const addLine = () => {
    if (!canvas) return;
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
    onClose();
  };

  const addText = () => {
    if (!canvas) return;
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
    onClose();
  };

  const addStar = () => {
    if (!canvas) return;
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
    onClose();
  };

  const uploadImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file || !canvas) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string | undefined;
        if (!dataUrl) return;

        fabric.Image.fromURL(dataUrl, undefined, (img: fabric.Image) => {
          img.scaleToWidth(320); // or .scale(0.5)
          img.set({
            left: 120,
            top: 120,
            cornerSize: 10,
          });
          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();
          saveState();
        });
      };
      reader.readAsDataURL(file);
    };
    input.click();
    onClose();
  };

  if (!isOpen) return null;

  const menuItems = [
    { icon: Square, label: 'Rectangle', shortcut: 'R', action: addRectangle },
    { icon: Circle, label: 'Circle', shortcut: 'C', action: addCircle },
    { icon: Triangle, label: 'Triangle', shortcut: 'T', action: addTriangle },
    { icon: Minus, label: 'Line', shortcut: 'L', action: addLine },
    { icon: Type, label: 'Text', shortcut: 'X', action: addText },
    { icon: Star, label: 'Star', shortcut: 'S', action: addStar },
    { icon: Image, label: 'Image', shortcut: 'I', action: uploadImage },
  ];

  return (
    <div
      ref={menuRef}
      className='absolute top-15 left-1/2 transform -translate-x-1/2 bg-[#1f1f1f] border border-[#333] rounded-xl p-2 shadow-2xl z-50 min-w-50'
    >
      {menuItems.map((item, index) => (
        <button
          key={index}
          onClick={item.action}
          className='w-full flex items-center gap-3 px-4 py-3 hover:bg-[#2a2a2a] rounded-lg transition-colors text-sm font-medium text-white'
        >
          <item.icon size={20} className='shrink-0' />
          <span className='flex-1 text-left'>{item.label}</span>
          <span className='text-xs text-[#a0a0a0]'>{item.shortcut}</span>
        </button>
      ))}
    </div>
  );
};

export default AddMenu;
