import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-emerald-300 absolute top-0 left-0" style={{ animationDelay: '0.1s' }}></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;