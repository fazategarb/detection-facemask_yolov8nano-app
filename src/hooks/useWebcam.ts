import { useState, useRef, useCallback } from 'react';

export const useWebcam = () => {
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
      }
    } catch (err) {
      console.error("Gagal mengakses webcam laptop:", err);
    }
  }, []);

  return { videoRef, isStreaming, startWebcam };
}
