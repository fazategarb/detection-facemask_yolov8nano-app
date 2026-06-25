import React from 'react';

interface NavbarProps {
  isConnected: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isConnected }) => {
  return (
    <header className="bg-gray-800 border-b border-gray-700 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-wide text-emerald-400">YOLOv8 Mask Detector AI</h1>
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-red-500'}`}></span>
          <span className="text-sm font-medium">{isConnected ? 'Server Connected' : 'Server Disconnected'}</span>
        </div>
      </div>
    </header>
  );
};