import { useRef } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { useWebcam } from './hooks/useWebcam';
import { CameraStream } from './components/detection/CameraStream';
import { ControlPanel } from './components/detection/ControlPanel';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Memanggil custom hooks terpisah
  const { videoRef, isStreaming, startWebcam } = useWebcam();
  const { detections, isConnected, sendFrame } = useWebSocket('ws://localhost:8000/ws');

  // Menangani aksi simpan foto ke endpoint HTTP POST backend
  const handleSaveSnapshot = async () => {
    if (canvasRef.current) {
      const base64Image = canvasRef.current.toDataURL('image/jpeg');
      try {
        const response = await fetch('http://localhost:8000/api/sample', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: base64Image }),
        });
        const resData = await response.json();
        alert(resData.message);
      } catch (error) {
        console.error("Gagal mengirim ke endpoint API:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      {/* NAVBAR */}
      <header className="bg-gray-800 border-b border-gray-700 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide text-emerald-400">YOLOv8 Mask Detector AI</h1>
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-red-500'}`}></span>
            <span className="text-sm font-medium">{isConnected ? 'Server Connected' : 'Server Disconnected'}</span>
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE */}
      <main className="flex-1 container mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-6 items-start justify-center">
        <CameraStream
          videoRef={videoRef}
          canvasRef={canvasRef}
          isStreaming={isStreaming}
          isConnected={isConnected}
          detections={detections}
          sendFrame={sendFrame}
        />
        
        <ControlPanel
          isStreaming={isStreaming}
          onStartCamera={startWebcam}
          onTakeSnapshot={handleSaveSnapshot}
        />
      </main>
    </div>
  );
}