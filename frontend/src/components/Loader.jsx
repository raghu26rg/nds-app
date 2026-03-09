import React from 'react';

export const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-accent/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-[#FF4757]/30 rounded-full"></div>
        <div className="absolute inset-2 border-4 border-[#FF4757] border-b-transparent rounded-full animate-[spin_1.5s_linear_infinite_reverse]"></div>
      </div>
      <p className="text-sm font-medium text-text-muted animate-pulse tracking-widest uppercase">{message}</p>
    </div>
  );
};
