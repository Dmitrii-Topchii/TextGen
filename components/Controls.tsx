import React from 'react';
import { TextStyle } from '../types';
import { PsychedelicIcon, HerbalIcon, GlitchIcon, NeonIcon } from './Icons';

interface ControlsProps {
  activeStyle: TextStyle;
  onStyleChange: (style: TextStyle) => void;
}

/**
 * An array of style objects, each defining a text style option.
 * @type {{id: TextStyle, label: string, icon: React.FC, className: string}[]}
 * @property {TextStyle} id - The unique identifier for the style.
 * @property {string} label - The display name of the style.
 * @property {React.FC} icon - The icon component for the style.
 * @property {string} className - The CSS classes for the style's button.
 */
const styles: { id: TextStyle; label: string; icon: React.FC; className: string }[] = [
  { id: TextStyle.PSYCHEDELIC, label: 'Psychedelic', icon: PsychedelicIcon, className: 'from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 focus:ring-indigo-400' },
  { id: TextStyle.HERBAL_HAZE, label: 'Herbal Haze', icon: HerbalIcon, className: 'from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 focus:ring-emerald-400' },
  { id: TextStyle.GLITCH, label: 'Glitch', icon: GlitchIcon, className: 'from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 focus:ring-rose-400' },
  { id: TextStyle.NEON_GLOW, label: 'Neon Glow', icon: NeonIcon, className: 'from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500 focus:ring-fuchsia-400' },
];

/**
 * A component that provides controls for changing the text style.
 * @param {object} props - The component props.
 * @param {TextStyle} props.activeStyle - The currently active text style.
 * @param {(style: TextStyle) => void} props.onStyleChange - The function to call when a new style is selected.
 * @returns {React.ReactElement} The rendered controls component.
 */
export const Controls: React.FC<ControlsProps> = ({ activeStyle, onStyleChange }) => {
  const baseClasses = "flex items-center justify-center w-full text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 transform hover:-translate-y-1 shadow-lg";
  const activeClasses = "ring-2 ring-offset-2 ring-offset-gray-900 scale-105";
  const inactiveClasses = "bg-gray-700";

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {styles.map(({ id, label, icon: Icon, className }) => (
          <button
            key={id}
            onClick={() => onStyleChange(id)}
            className={`${baseClasses} bg-gradient-to-r ${className} ${activeStyle === id ? 'ring-2 ring-white' : ''}`}
            aria-pressed={activeStyle === id}
          >
            <Icon />
            <span className="ml-2">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
