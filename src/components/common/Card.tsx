import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ className = "" }) => {
  return (
    <div className={`bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl ${className}`}>
      children
    </div>
  );
};