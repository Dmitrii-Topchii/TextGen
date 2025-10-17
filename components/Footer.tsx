import React from 'react';

/**
 * A simple footer component that displays a message about the technologies used.
 * @returns {React.ReactElement} The rendered footer.
 */
export const Footer: React.FC = () => {
  return (
    <footer className="w-full text-center p-4 mt-8">
      <p className="text-gray-500 text-sm">
        Built with React & Tailwind CSS.
      </p>
    </footer>
  );
};
