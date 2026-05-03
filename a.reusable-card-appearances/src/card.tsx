import React from 'react';

type CardProps = Readonly<{
  children: React.ReactNode;
  title?: string;
  className?: string;
}>;

export function Card({ children, title, className = "" }: CardProps) {
  return (
    <div className={`relative rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-md transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:-translate-y-2 ${className}`}>
      {title && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white px-6">
          <h3 className="text-sm font-black tracking-widest text-blue-600 uppercase whitespace-nowrap">
            {title}
          </h3>
        </div>
      )}
      <div className="flex flex-col h-full items-center justify-center min-h-[220px]">
        {children}
      </div>
    </div>
  );
}

export function WarningCard({ children, title }: CardProps) {
  return (
    <Card title={title} className="border-yellow-400 bg-yellow-50/30">
      {children}
    </Card>
  );
}