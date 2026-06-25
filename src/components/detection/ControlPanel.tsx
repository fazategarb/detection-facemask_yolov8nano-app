import React from 'react';

interface ControlPanelProps {
  isStreaming: boolean;
  onStartCamera: () => void;
  onTakeSnapshot: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isStreaming,
  onStartCamera,
  onTakeSnapshot,
}) => {
  return (
    <div className="w-full lg:w-1/3 bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl space-y-6">
      <h2 className="text-lg font-semibold border-b border-gray-700 pb-2 text-gray-200">Control Center</h2>

      <div className="flex flex-col gap-3">
        <button
          onClick={onStartCamera}
          disabled={isStreaming}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md ${
            isStreaming
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white active:scale-[0.98]'
          }`}
        >
          Nyalakan Kamera
        </button>

        <button
          onClick={onTakeSnapshot}
          disabled={!isStreaming}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md ${
            !isStreaming
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 text-white active:scale-[0.98]'
          }`}
        >
          Take & Save Snapshot
        </button>
      </div>

      <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Sistem Deteksi Kelas:</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded bg-emerald-500"></span>
            <span>With Mask (Masker Sesuai)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded bg-amber-500"></span>
            <span>Incorrect Mask (Kurang Benar)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded bg-red-500"></span>
            <span>Without Mask (Tidak Pakai)</span>
          </div>
        </div>
      </div>
    </div>
  );
};