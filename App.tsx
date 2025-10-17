import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Controls } from './components/Controls';
import { TextInput } from './components/TextInput';
import { TextDisplay } from './components/TextDisplay';
import { TextStyle } from './types';

/**
 * The main application component.
 * It manages the state for the text and the active text style,
 * and integrates the Header, TextInput, Controls, TextDisplay, and Footer components.
 * @returns {React.ReactElement} The rendered application.
 */
const App: React.FC = () => {
  const [text, setText] = useState<string>('Hello World');
  const [activeStyle, setActiveStyle] = useState<TextStyle>(TextStyle.PSYCHEDELIC);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
          <TextInput text={text} onTextChange={setText} />
          <Controls activeStyle={activeStyle} onStyleChange={setActiveStyle} />
          <TextDisplay text={text} style={activeStyle} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
