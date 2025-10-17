import React from 'react';

/**
 * An icon representing text.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const TextIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10M4 7h4M4 17h4m4-10v10M8 7v10m8-10h4M16 7v10m0-5h4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7l-1.5 5L12 17l1.5-5L12 7z" />
  </svg>
);

/**
 * An icon representing the psychedelic style.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const PsychedelicIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10"/>
        <path d="M12 2c-2.946 0-5.5.94-7.43 2.5"/>
        <path d="M12 22c2.946 0 5.5-.94 7.43-2.5"/>
        <path d="M12 12c-2.946 0-5.5-.94-7.43-2.5"/>
        <path d="M19.43 14.5c-1.93 1.56-4.484 2.5-7.43 2.5"/>
        <path d="M12 12c2.946 0 5.5.94 7.43 2.5"/>
    </svg>
);

/**
 * An icon representing the herbal haze style.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const HerbalIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

/**
 * An icon representing the glitch style.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const GlitchIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

/**
 * An icon representing the neon glow style.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const NeonIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

/**
 * An icon for uploading files.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

/**
 * An icon for downloading files.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const DownloadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

/**
 * An icon representing magic or an automated process.
 * @returns {React.ReactElement} The rendered SVG icon.
 */
export const MagicIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 12l4.293 4.293a1 1 0 01-1.414 1.414L10 13.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 12 4.293 7.707a1 1 0 011.414-1.414L10 10.586l4.293-4.293a1 1 0 011.414 0z" />
  </svg>
);
