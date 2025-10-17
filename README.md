<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Weird Text Generator

This project is a fun and interactive web application that allows users to generate "weird" text styles and transform images. It's built with React and Tailwind CSS, and it showcases a variety of creative text and image effects.

View your app in AI Studio: https://ai.studio/apps/drive/17R3ebN56eSbq9LikP-KSi5NgB9fBxKjO

## Features

- **Real-time text input:** See your text transform as you type.
- **Multiple text styles:** Choose from a variety of unique and eye-catching text styles, including:
  - Psychedelic
  - Herbal Haze
  - Glitch
  - Neon Glow
- **Image transformation:** Upload an image and transform it into a black and white or psychedelic masterpiece using the Google Gemini API.
- **Responsive design:** The application is fully responsive and works on all screen sizes.

## Project Structure

The project is organized into the following directory structure:

```
/
|-- components/
|   |-- Controls.tsx
|   |-- Footer.tsx
|   |-- Header.tsx
|   |-- Icons.tsx
|   |-- ImageDisplay.tsx
|   |-- ImageUploader.tsx
|   |-- Loader.tsx
|   |-- TextDisplay.tsx
|   |-- TextInput.tsx
|-- App.tsx
|-- constants.ts
|-- index.html
|-- index.tsx
|-- package.json
|-- README.md
|-- types.ts
```

- **`App.tsx`**: The main application component that manages the state and integrates all other components.
- **`components/`**: This directory contains all the reusable React components used in the application.
  - **`Controls.tsx`**: Provides the buttons for selecting the different text styles.
  - **`Footer.tsx`**: A simple footer that displays information about the technologies used.
  - **`Header.tsx`**: The main header of the application, displaying the title.
  - **`Icons.tsx`**: Contains all the SVG icons used in the application.
  - **`ImageDisplay.tsx`**: Displays the original and transformed images.
  - **`ImageUploader.tsx`**: A component for uploading images via drag-and-drop or file selection.
  - **`Loader.tsx`**: A loading spinner that is displayed during image transformation.
  - **`TextDisplay.tsx`**: Displays the text with the selected style applied.
  - **`TextInput.tsx`**: A text area for user input.
- **`constants.ts`**: This file contains constants used throughout the application, such as the prompts for image conversion.
- **`index.tsx`**: The entry point of the React application.
- **`types.ts`**: Contains the TypeScript enums for `TextStyle` and `ConversionType`.

## Run Locally

**Prerequisites:** Node.js

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set the `GEMINI_API_KEY`:**
   The image transformation feature uses the Google Gemini API. To use this feature, you need to provide your own API key.

   Create a `.env.local` file in the root of the project and add your Gemini API key:
   ```
   GEMINI_API_KEY=your-api-key
   ```
   You can obtain a Gemini API key from the [Google AI Studio](https://makersuite.google.com/).

4. **Run the app:**
   ```bash
   npm run dev
   ```

## Usage

1. **Enter text:** Type your desired text into the input field.
2. **Choose a style:** Select one of the available text styles to see the text transform in real-time.
3. **Upload an image:** Drag and drop an image or click to browse and select an image file.
4. **Transform the image:** Once an image is uploaded, you can choose to transform it into a black and white or psychedelic version.
5. **Download the image:** After the image has been transformed, you can download it by clicking the download icon.