import React from 'react';

interface CyberButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  onClick?: () => void;
}

const CyberButton: React.FC<CyberButtonProps> = ({ 
  children, 
  variant = "primary", 
  className = "", 
  onClick 
}) => {
  const baseStyles = "relative flex items-center justify-center overflow-hidden transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none uppercase font-black tracking-wider px-6 py-2 h-12";
  const variants = {
    primary: "bg-primary text-background-dark cyber-shadow hover:bg-primary/90",
    outline: "border-2 border-primary text-primary hover:bg-primary/10"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default CyberButton;
