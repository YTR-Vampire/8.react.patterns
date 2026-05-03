import React from 'react';

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:border-blue-400 transition-colors ${className}`}>
      {children}
    </div>
  );
};