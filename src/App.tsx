import { useState } from 'react';
import TopToolbar from './components/top-toolbar';
import LeftSidebar from './components/left-sidebar';
import CanvasArea from './components/canvas-area';
import RightPanel from './components/right-panel';
import BottomToolbar from './components/bottom-toolbar';
import AddMenu from './components/add-menu';
import { useKeyboardShortcuts } from './hooks/use-keyboard-shortcuts';

function App() {
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showColorPanel, setShowColorPanel] = useState(true);

  // Enable keyboard shortcuts
  useKeyboardShortcuts();

  return (
    <div className='flex flex-col h-screen bg-[#1a1a1a] text-white overflow-hidden'>
      <TopToolbar showAddMenu={showAddMenu} setShowAddMenu={setShowAddMenu} />

      <AddMenu isOpen={showAddMenu} onClose={() => setShowAddMenu(false)} />

      <div className='flex flex-1 overflow-hidden'>
        <LeftSidebar />
        <CanvasArea />
        <RightPanel
          isOpen={showColorPanel}
          onClose={() => setShowColorPanel(false)}
        />
      </div>

      <BottomToolbar
        onToggleColorPanel={() => setShowColorPanel(!showColorPanel)}
      />
    </div>
  );
}

export default App;
