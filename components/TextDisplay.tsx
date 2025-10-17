import React from 'react';
import { TextStyle } from '../types';

interface TextDisplayProps {
  text: string;
  style: TextStyle;
}

/**
 * Returns the CSS classes for a given text style.
 * @param {TextStyle} style - The text style.
 * @returns {string} The CSS classes for the style.
 */
const getStyleClasses = (style: TextStyle): string => {
  const baseClasses = "text-4xl md:text-6xl lg:text-7xl font-bold break-words transition-all duration-500";
  
  switch (style) {
    case TextStyle.PSYCHEDELIC:
      return `${baseClasses} text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-[size:200%_auto] animate-psychedelic`;
    case TextStyle.HERBAL_HAZE:
      return `${baseClasses} font-damion text-green-400 animate-haze-float [text-shadow:0_0_5px_#22c55e,0_0_10px_#facc15]`;
    case TextStyle.GLITCH:
      return `relative font-orbitron text-4xl md:text-6xl lg:text-7xl font-bold uppercase glitch-text text-white`;
    case TextStyle.NEON_GLOW:
      return `${baseClasses} font-orbitron text-purple-300 animate-neon-flicker`;
    default:
      return baseClasses;
  }
};

/**
 * A component that displays text with a glitch effect.
 * The effect is created by layering two text shadows in opposite directions.
 * @param {object} props - The component props.
 * @param {string} props.text - The text to display.
 * @param {string} props.className - The CSS classes to apply to the component.
 * @returns {React.ReactElement} The rendered glitch text component.
 */
const GlitchText: React.FC<{ text: string, className: string }> = ({ text, className }) => (
  <div 
    className={className} 
    data-text={text}
    style={{
        textShadow: '-3px -3px 0px #f87171, 3px 3px 0px #60a5fa'
    }}
  >
    <span 
        className="absolute inset-0"
        style={{
            textShadow: '3px 3px 0px #f87171, -3px -3px 0px #60a5fa'
        }}
    >
        {text}
    </span>
    {text}
  </div>
);

/**
 * A component that displays text with a selected style.
 * @param {object} props - The component props.
 * @param {string} props.text - The text to display.
 * @param {TextStyle} props.style - The style to apply to the text.
 * @returns {React.ReactElement} The rendered text display component.
 */
export const TextDisplay: React.FC<TextDisplayProps> = ({ text, style }) => {
  const displayText = text.trim() === '' ? 'Your weird text will appear here.' : text;

  const renderContent = () => {
    const classes = getStyleClasses(style);
    if (style === TextStyle.GLITCH) {
      return <GlitchText text={displayText} className={classes} />;
    }
    return <p className={classes}>{displayText}</p>;
  };

  return (
    <div className="w-full min-h-[250px] flex items-center justify-center text-center p-6 bg-gray-800/30 border border-gray-700/50 rounded-2xl shadow-xl">
      {renderContent()}
    </div>
  );
};
