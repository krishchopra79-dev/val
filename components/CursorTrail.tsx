
import React, { useState, useEffect, useCallback, useRef } from 'react';

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  emoji: string;
  size: number;
  opacity: number;
  rotation: number;
  life: number;
}

const EMOJIS = ['💖', '💕', '💘', '❤️', '😘', '🌹', '✨', '🌸', '💝'];

const CursorTrail: React.FC = () => {
  const [particles, setParticles] = useState<TrailParticle[]>([]);
  const lastMousePos = useRef({ x: 0, y: 0 });

  const addParticle = useCallback((x: number, y: number) => {
    const id = Math.random();
    
    // Calculate velocity based on movement to give it that "thrown" comet look
    const dx = x - lastMousePos.current.x;
    const dy = y - lastMousePos.current.y;
    
    const newParticle: TrailParticle = {
      id,
      x,
      y,
      // Particles move slightly opposite to mouse direction for tail effect
      vx: -dx * 0.2 + (Math.random() - 0.5) * 2,
      vy: -dy * 0.2 + (Math.random() - 0.5) * 2,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      size: Math.random() * 15 + 15,
      opacity: 0.8,
      rotation: Math.random() * 360,
      life: 1.0,
    };

    lastMousePos.current = { x, y };
    setParticles((prev) => [...prev.slice(-40), newParticle]);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Spawn particles more frequently for a dense tail
      addParticle(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [addParticle]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy + 0.5, // slight gravity
            opacity: p.opacity - 0.02,
            size: p.size * 0.97,
            life: p.life - 0.02,
            rotation: p.rotation + 2,
          }))
          .filter((p) => p.life > 0)
      );
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
            transition: 'opacity 0.05s linear',
            filter: 'drop-shadow(0px 2px 4px rgba(255, 77, 109, 0.3))',
            willChange: 'transform, opacity',
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
};

export default CursorTrail;
