import React from 'react';
import { TextStyle } from '../types';

interface TextDisplayProps {
  text: string;
  style: TextStyle;
}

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
