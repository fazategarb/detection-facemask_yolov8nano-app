import { useEffect, useRef, useState } from 'react';
import { type BoundingBox, type WSResponse } from '../types/detection';

export const useWebSocket = (url: string) => {
  const [detections, setDetections] = useState<BoundingBox[]>([]);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
      console.log("🔌 Terhubung ke Backend FastAPI!"); // FIXED: Mengganti print ke console.log
    };

    ws.onmessage = (event) => {
      try {
        const response: WSResponse = JSON.parse(event.data);
        if (response.status === 'success') {
          setDetections(response.data);
        }
      } catch (error) {
        console.error("Gagal membaca data dari server:", error);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
      console.log("🛑 Koneksi WebSocket terputus."); // FIXED: Mengganti print ke console.log
    };

    return () => {
      ws.close();
    };
  }, [url]);

  const sendFrame = (base64Image: string) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(base64Image);
    }
  };

  return { detections, isConnected, sendFrame };
};