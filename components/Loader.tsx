
import React from 'react';

/**
 * A component that displays a loading spinner and a message.
 * @returns {React.ReactElement} The rendered loader component.
 */
export const Loader: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex flex-col items-center justify-center z-10">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
      <p className="text-white mt-4 text-lg font-semibold">Alchemizing...</p>
    </div>
  );
};
