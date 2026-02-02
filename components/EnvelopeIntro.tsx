
import React, { useState } from 'react';

interface EnvelopeIntroProps {
  onOpen: () => void;
}

const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    // Timing matches the CSS transitions
    setTimeout(() => {
      setIsDone(true);
      onOpen();
    }, 1200);
  };

  if (isDone) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#fdfaf6] transition-opacity duration-1000 ${isOpening ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Top Half of Envelope */}
      <div 
        className={`absolute top-0 left-0 w-full h-1/2 bg-[#fdfaf6] border-b border-black/5 transition-transform duration-1000 ease-in-out z-10`}
        style={{ 
          transform: isOpening ? 'translateY(-100%)' : 'translateY(0)',
          backgroundImage: 'radial-gradient(circle at 50% 100%, #fdfaf6 0%, #f4f1ea 100%)'
        }}
      >
        {/* Top flap visual detail */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] h-[120%] border-2 border-black/5 rounded-[100%] translate-y-1/2 pointer-events-none" />
      </div>

      {/* Bottom Half of Envelope */}
      <div 
        className={`absolute bottom-0 left-0 w-full h-1/2 bg-[#fdfaf6] border-t border-black/5 transition-transform duration-1000 ease-in-out z-10`}
        style={{ 
          transform: isOpening ? 'translateY(100%)' : 'translateY(0)',
          backgroundImage: 'radial-gradient(circle at 50% 0%, #fdfaf6 0%, #f4f1ea 100%)'
        }}
      >
        {/* Bottom pocket visual detail */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110%] h-[120%] border-2 border-black/5 rounded-[100%] -translate-y-1/2 pointer-events-none" />
      </div>

      {/* The Wax Seal */}
      <div 
        className={`absolute z-[20] transition-all duration-700 ease-in-out transform-gpu`}
        style={{ 
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? '1.5' : '1',
          cursor: 'none'
        }}
      >
        <button 
          onClick={handleOpen}
          className="group relative flex items-center justify-center w-48 h-48 active:scale-95 transition-transform duration-200"
          aria-label="Open Letter"
        >
          {/* Wax Seal Outer (Organic edges) */}
          <div className="absolute inset-0 bg-[#b91c1c] rounded-full shadow-2xl transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(185,28,28,0.4)]">
            <div className="absolute inset-1 border-[6px] border-[#a01a1a] rounded-full" />
            <div className="absolute inset-4 border-[1px] border-white/10 rounded-full" />
          </div>
          
          {/* Inner Seal with text */}
          <div className="relative z-10 text-center text-[#7f1d1d] pointer-events-none">
            <p className="font-serif italic text-lg leading-tight opacity-70">For</p>
            <h2 className="font-serif italic text-3xl tracking-tight">Suuwhoo</h2>
          </div>

          {/* Shine effect */}
          <div className="absolute top-4 left-8 w-12 h-6 bg-white/10 rounded-full blur-md -rotate-45" />
        </button>
      </div>

      {/* Grainy Texture for Envelope Paper */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-[15]" style={{ filter: 'url(#grainy)' }} />
    </div>
  );
};

export default EnvelopeIntro;
