
import React, { useState, useEffect, useRef, useCallback } from 'react';
import CupidCursor from './components/CupidCursor';
import ConfettiEffect from './components/ConfettiEffect';
import CursorTrail from './components/CursorTrail';
import EnvelopeIntro from './components/EnvelopeIntro';
import { PROPOSAL_LANGUAGES } from './constants';

const App: React.FC = () => {
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [langIndex, setLangIndex] = useState(0);
  const [isAccepted, setIsAccepted] = useState(false);
  const [hasInteractedWithNo, setHasInteractedWithNo] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Multilingual Cycle
  useEffect(() => {
    if (isAccepted || !isIntroOpen) return;
    const interval = setInterval(() => {
      setLangIndex(prev => (prev + 1) % PROPOSAL_LANGUAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isAccepted, isIntroOpen]);

  // Handle cursor-driven interactions
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    setMousePos({ x, y });
    
    if (!isIntroOpen || isAccepted || !noButtonRef.current) return;

    const rect = noButtonRef.current.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const dist = Math.sqrt(
      Math.pow(e.clientX - btnCenterX, 2) + Math.pow(e.clientY - btnCenterY, 2)
    );

    const threshold = 120;

    if (dist < threshold) {
      if (!hasInteractedWithNo) setHasInteractedWithNo(true);
      
      const angle = Math.atan2(btnCenterY - e.clientY, btnCenterX - e.clientX);
      let newX = noButtonPos.x + Math.cos(angle) * 80;
      let newY = noButtonPos.y + Math.sin(angle) * 80;

      const padding = 100;
      const maxX = window.innerWidth / 2 - padding;
      const minX = -window.innerWidth / 2 + padding;
      const maxY = window.innerHeight / 2 - padding;
      const minY = -window.innerHeight / 2 + padding;

      if (newX > maxX || newX < minX) newX = -newX * 0.5;
      if (newY > maxY || newY < minY) newY = -newY * 0.5;

      setNoButtonPos({ x: newX, y: newY });
    }
  }, [noButtonPos, isAccepted, hasInteractedWithNo, isIntroOpen]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const handleYes = () => {
    setIsAccepted(true);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-screen h-screen flex flex-col items-center justify-center bg-[#5c0e2a] overflow-hidden select-none"
    >
      {/* Visual Helpers always visible */}
      <CursorTrail />
      <CupidCursor />
      
      {/* Starting Envelope Experience */}
      <EnvelopeIntro onOpen={() => setIsIntroOpen(true)} />

      {/* Effects */}
      {isAccepted && <ConfettiEffect />}

      {/* Satin Background System */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden scale-110 transition-opacity duration-1000 ${isIntroOpen ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-[#800F2F]" />
        
        <div 
          className="absolute inset-0 opacity-80 mix-blend-soft-light transition-transform duration-[3s] ease-out"
          style={{ 
            transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px) scale(1.2)`,
            background: 'radial-gradient(circle at 50% 50%, #FF4D6D 0%, transparent 70%)'
          }}
        />

        <div 
          className="absolute inset-0 opacity-50 mix-blend-screen transition-transform duration-[2s] ease-out"
          style={{ transform: `translate(${mousePos.x * 50}px, ${mousePos.y * 50}px)` }}
        >
          <div className="absolute top-[-10%] right-[-10%] w-[100%] h-[100%] bg-gradient-to-bl from-[#FF758F] via-[#FF8FA3]/20 to-transparent blur-[120px] -rotate-12" />
        </div>

        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay transition-transform duration-[2.5s] ease-out"
          style={{ transform: `translate(${mousePos.x * 80}px, ${mousePos.y * 80}px)` }}
        >
          <div className="absolute bottom-[0%] left-[-10%] w-[120%] h-[80%] bg-gradient-to-tr from-[#F9BEC7] via-transparent to-transparent blur-[160px] rotate-45" />
        </div>

        <div 
          className="absolute inset-0 opacity-70 mix-blend-multiply transition-transform duration-[4s] ease-out"
          style={{ transform: `translate(${mousePos.x * -40}px, ${mousePos.y * -40}px)` }}
        >
          <div className="absolute top-[20%] left-[20%] w-[100%] h-[100%] bg-gradient-to-br from-black/50 via-transparent to-black/30 blur-[180px]" />
        </div>

        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none">
          <div className="w-full h-full" style={{ filter: 'url(#grainy)' }} />
        </div>
      </div>

      {/* Content Area */}
      <div className={`relative z-10 transition-all duration-1000 ease-in-out ${isAccepted ? 'blur-sm opacity-20' : isIntroOpen ? 'opacity-100' : 'opacity-0 translate-y-4'}`}>
        <div className="text-center px-4 max-w-4xl">
          <h1 
            key={langIndex}
            className="text-4xl md:text-6xl font-light text-white tracking-tight animate-fade-in transition-opacity duration-1000 drop-shadow-2xl"
          >
            {PROPOSAL_LANGUAGES[langIndex].text}
          </h1>
          
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
            <button
              onClick={handleYes}
              className="group relative px-10 py-4 bg-white text-[#A4133C] rounded-full text-lg font-medium shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:shadow-white/20 transition-all duration-500 hover:scale-110 active:scale-95 z-50 overflow-hidden"
            >
              <span className="relative z-10">Yes 💖</span>
              <div className="absolute inset-0 bg-[#A4133C] opacity-0 group-hover:opacity-10 transition-opacity" />
            </button>

            <button
              ref={noButtonRef}
              style={{
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
              className="px-8 py-4 bg-white/5 backdrop-blur-xl text-white/50 border border-white/20 rounded-full text-lg font-medium shadow-sm transition-all duration-300 hover:text-white hover:bg-white/20"
            >
              No 😶
            </button>
          </div>
        </div>
      </div>

      {/* Success View Overlay */}
      <div 
        className={`absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none transition-all duration-1000 delay-300 ${isAccepted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        {isAccepted && (
          <div className="text-center">
            <h2 className="text-6xl md:text-8xl font-semibold text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              I love you! 🤍
            </h2>
            <p className="mt-8 text-xl text-white/80 font-light tracking-[0.2em] uppercase">
              See you on Valentine's Day
            </p>
          </div>
        )}
      </div>

      {/* Footer & Feedback Messages */}
      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none z-[60]">
        <div className={`text-white/40 text-xs font-light transition-all duration-700 ease-out italic ${hasInteractedWithNo && !isAccepted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          no doesnt seem to be a valid answer, sorry :(
        </div>
        <div className="text-white/20 text-[10px] font-light tracking-[0.5em] uppercase">
          DESIGNED WITH LOVE -KRISH
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s cubic-bezier(0.23, 1, 0.32, 1);
        }
      `}</style>
    </div>
  );
};

export default App;
