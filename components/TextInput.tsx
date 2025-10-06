import React from 'react';

interface TextInputProps {
  text: string;
  onTextChange: (text: string) => void;
}

export const TextInput: React.FC<TextInputProps> = ({ text, onTextChange }) => {
  return (
    <div className="w-full">
      <label htmlFor="text-input" className="block text-sm font-medium text-gray-400 mb-2">
        Enter your text
      </label>
      <textarea
        id="text-input"
        rows={3}
        className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 resize-none shadow-inner"
        placeholder="Type something cool..."
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
      />
    </div>
  );
};
