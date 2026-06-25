import React from 'react';

interface DetectionCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const DetectionCanvas: React.FC<DetectionCanvasProps> = ({ canvasRef }) => {
  return (
    <canvas 
      ref={canvasRef} 
      className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none" 
      width="640" 
      height="480" 
    />
  );
};