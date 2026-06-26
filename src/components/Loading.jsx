import React from 'react';

function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-brand-light select-none">
      <div className="w-12 h-12 border-4 border-brand-accent border-t-brand-dark rounded-full animate-spin" aria-label="Loading content"></div>
      <p className="mt-4 text-brand-dark font-medium animate-pulse">Loading...</p>
    </div>
  );
}

export default Loading;
