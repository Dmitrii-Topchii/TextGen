import React from 'react';
import { TextIcon } from './Icons';

/**
 * A header component that displays the application title and an icon.
 * @returns {React.ReactElement} The rendered header.
 */
export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm p-4 border-b border-gray-700/50 sticky top-0 z-20">
      <div className="container mx-auto flex items-center justify-center">
        <TextIcon />
        <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500 ml-3">
          Weird Text Generator
        </h1>
      </div>
    </header>
  );
};
