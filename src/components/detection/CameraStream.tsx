import React, { useEffect } from 'react';
import { type BoundingBox } from '../../types/detection';

interface CameraStreamProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isStreaming: boolean;
  isConnected: boolean;
  detections: BoundingBox[];
  sendFrame: (base64Image: string) => void;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const CameraStream: React.FC<CameraStreamProps> = ({
  videoRef,
  isStreaming,
  isConnected,
  detections,
  sendFrame,
  canvasRef,
}) => {
  // FIX: Menggunakan useRef menggantikan useState untuk history frame agar linter aman
  const historyRef = React.useRef<BoundingBox[][]>([]);
  const HISTORY_FRAME_COUNT = 5;

  // Loop pengiriman frame ke backend
  useEffect(() => {
    let intervalId: number | undefined;

    if (isStreaming && isConnected) {
      intervalId = window.setInterval(() => {
        if (videoRef.current && canvasRef.current) {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');

          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const base64Frame = canvas.toDataURL('image/jpeg', 0.7);
            sendFrame(base64Frame);
          }
        }
      }, 100);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isStreaming, isConnected, sendFrame, videoRef, canvasRef]);

  // Menggambar canvas (Smoothing Logic digabung langsung saat detections berubah)
  useEffect(() => {
    if (!canvasRef.current || !videoRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Bersihkan dan gambar ulang background frame asli
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    // Update history penampung secara langsung (Ref tidak memicu render beruntun)
    if (detections && detections.length > 0) {
      historyRef.current = [detections, ...historyRef.current].slice(0, HISTORY_FRAME_COUNT);
    } else {
      historyRef.current = [];
    }

    const detectionsHistory = historyRef.current;

    if (detectionsHistory.length > 0) {
      const latestFrame = detectionsHistory[0];

      latestFrame.forEach((item, index) => {
        const matchingDetections = detectionsHistory.map((f) => f[index]).filter(Boolean);
        if (matchingDetections.length === 0) return;

        const total = matchingDetections.length;
        let sumX1 = 0, sumY1 = 0, sumX2 = 0, sumY2 = 0;

        matchingDetections.forEach((d) => {
          const [x1, y1, x2, y2] = d.bbox;
          sumX1 += x1; sumY1 += y1; sumX2 += x2; sumY2 += y2;
        });

        const sX1 = sumX1 / total; const sY1 = sumY1 / total;
        const sX2 = sumX2 / total; const sY2 = sumY2 / total;

        let color = '#EF4444'; // without_mask
        if (item.class === 'with_mask') color = '#10B981'; // Hijau
        if (item.class === 'incorrect_mask') color = '#F59E0B'; // Amber

        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.strokeRect(sX1, sY1, sX2 - sX1, sY2 - sY1);

        ctx.fillStyle = color;
        ctx.fillRect(sX1, sY1 - 25, sX2 - sX1, 25);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 14px Sans-Serif';
        ctx.fillText(`${item.class} (${(item.confidence * 100).toFixed(0)}%)`, sX1 + 5, sY1 - 7);
      });
    }
  }, [detections, videoRef, canvasRef]);

  return (
    <div className="w-full lg:w-2/3 bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-xl flex flex-col items-center">
      <div className="relative w-full max-w-160 aspect-video bg-gray-950 rounded-lg overflow-hidden border border-gray-900">
        <video ref={videoRef} autoPlay playsInline muted className="absolute opacity-0 pointer-events-none" width="640" height="480" />
        <canvas ref={canvasRef} className="w-full h-full object-cover" width="640" height="480" />

        {!isStreaming && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-950 text-gray-400 p-4 text-center">
            <p className="mb-2 font-medium">Kamera Belum Aktif</p>
            <p className="text-xs text-gray-500 max-w-xs">Klik tombol "Nyalakan Kamera" untuk mengaktifkan sistem inferensi.</p>
          </div>
        )}
      </div>
    </div>
  );
};