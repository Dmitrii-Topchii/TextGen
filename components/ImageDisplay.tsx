
import React from 'react';
import { Loader } from './Loader';
import { DownloadIcon, MagicIcon } from './Icons';

interface ImageDisplayProps {
  originalUrl: string | null;
  processedUrl: string | null;
  isLoading: boolean;
}

/**
 * A panel for displaying an image with a title.
 * @param {object} props - The component props.
 * @param {string} props.title - The title of the image panel.
 * @param {string | null} props.imageUrl - The URL of the image to display.
 * @param {React.ReactNode} [props.children] - Children to display when there is no image. This is used to display content in the panel when no image is available.
 * @returns {React.ReactElement} The rendered image panel.
 */
const ImagePanel: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode }> = ({ title, imageUrl, children }) => (
  <div className="w-full md:w-1/2 p-2 flex flex-col items-center">
    <h3 className="text-lg font-semibold text-gray-400 mb-3">{title}</h3>
    <div className="relative w-full aspect-square rounded-xl bg-gray-800/50 border border-gray-700/50 shadow-lg flex items-center justify-center overflow-hidden">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
      ) : children}
    </div>
  </div>
);

/**
 * A component for displaying the original and processed images.
 * @param {object} props - The component props.
 * @param {string | null} props.originalUrl - The URL of the original image.
 * @param {string | null} props.processedUrl - The URL of the processed image.
 * @param {boolean} props.isLoading - Whether the processed image is currently loading.
 * @returns {React.ReactElement} The rendered image display component.
 */
export const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalUrl, processedUrl, isLoading }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <ImagePanel title="Original" imageUrl={originalUrl} />
      <div className="w-full md:w-1/2 p-2 flex flex-col items-center">
        <h3 className="text-lg font-semibold text-gray-400 mb-3">Alchemized</h3>
        <div className="relative w-full aspect-square rounded-xl bg-gray-800/50 border border-gray-700/50 shadow-lg flex items-center justify-center overflow-hidden">
          {isLoading && <Loader />}
          {!isLoading && processedUrl && (
             <>
              <img src={processedUrl} alt="Processed" className="object-contain w-full h-full" />
              <a
                href={processedUrl}
                download="alchemized-image.png"
                className="absolute bottom-4 right-4 bg-indigo-600 text-white p-3 rounded-full hover:bg-indigo-500 transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
                aria-label="Download processed image"
              >
                <DownloadIcon />
              </a>
            </>
          )}
          {!isLoading && !processedUrl && (
            <div className="text-center text-gray-500 p-4">
              <div className="mx-auto w-12 h-12 mb-2"><MagicIcon /></div>
              <p>Your creation will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
