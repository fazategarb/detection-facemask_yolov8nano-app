import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'emerald' | 'blue' | 'gray';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'emerald', ...props }) => {
  const baseStyle = "w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md active:scale-[0.98] disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed";
  
  const variants = {
    emerald: "bg-emerald-600 hover:bg-emerald-500 text-white",
    blue: "bg-blue-600 hover:bg-blue-500 text-white",
    gray: "bg-gray-700 hover:bg-gray-600 text-gray-200"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]}`} {...props}>
      children
    </button>
  );
};