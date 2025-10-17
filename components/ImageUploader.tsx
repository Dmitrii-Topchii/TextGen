
import React, { useCallback, useState } from 'react';
import { UploadIcon } from './Icons';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
}

/**
 * A component that allows users to upload images via drag-and-drop or by selecting a file.
 * @param {object} props - The component props.
 * @param {(file: File) => void} props.onImageUpload - The function to call when an image is uploaded.
 * @returns {React.ReactElement} The rendered image uploader component.
 */
export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  /**
   * Handles the file change event when a user selects a file.
   * @param {React.ChangeEvent<HTMLInputElement>} e - The file change event.
   */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  /**
   * Handles the drop event when a user drops a file onto the component.
   * @param {React.DragEvent<HTMLDivElement>} e - The drop event.
   */
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      if(e.dataTransfer.files[0].type.startsWith('image/')) {
        onImageUpload(e.dataTransfer.files[0]);
      }
    }
  }, [onImageUpload]);

  /**
   * Handles the drag over event.
   * @param {React.DragEvent<HTMLDivElement>} e - The drag over event.
   */
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  /**
   * Handles the drag enter event.
   * @param {React.DragEvent<HTMLDivElement>} e - The drag enter event.
   */
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  /**
   * Handles the drag leave event.
   * @param {React.DragEvent<HTMLDivElement>} e - The drag leave event.
   */
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-8">
      <div 
        className={`w-full h-80 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
        ${isDragging ? 'border-indigo-500 bg-gray-800/50 scale-105' : 'border-gray-600 hover:border-indigo-600 hover:bg-gray-800/30'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input 
          id="file-upload" 
          type="file" 
          className="hidden" 
          accept="image/*"
          onChange={handleFileChange}
        />
        <div className="space-y-4">
          <div className="mx-auto text-gray-400">
            <UploadIcon />
          </div>
          <p className="text-xl font-semibold text-gray-300">Drag & drop your image here</p>
          <p className="text-gray-500">or click to browse</p>
        </div>
      </div>
    </div>
  );
};
