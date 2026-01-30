import { Box } from 'lucide-react';

const LeftSidebar = () => {
  return (
    <div className='w-20 bg-[#1f1f1f] border-r border-[#333] flex flex-col items-center py-5 gap-2'>
      <button className='flex flex-col items-center gap-1.5 w-15 py-3 hover:bg-[#2a2a2a] rounded-lg transition-colors text-[#a0a0a0] hover:text-white text-[10px] font-medium'>
        <Box size={28} />
        <span>Front</span>
      </button>
    </div>
  );
};

export default LeftSidebar;
