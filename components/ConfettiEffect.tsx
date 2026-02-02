
import React, { useState, useEffect, useCallback } from 'react';
import { ConfettiParticle } from '../types';
import { CELEBRATION_EMOJIS } from '../constants';

const ConfettiEffect: React.FC = () => {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);

  const spawnParticles = useCallback(() => {
    const newParticles: ConfettiParticle[] = [];
    for (let i = 0; i < 40; i++) {
      newParticles.push({
        id: Math.random() + i,
        emoji: CELEBRATION_EMOJIS[Math.floor(Math.random() * CELEBRATION_EMOJIS.length)],
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        rotation: Math.random() * 360,
        velocity: {
          x: (Math.random() - 0.5) * 15,
          y: (Math.random() - 0.8) * 15,
        },
        opacity: 1,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  useEffect(() => {
    spawnParticles();
    
    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.x * 0.01 + p.velocity.x,
            y: p.y + p.velocity.y + 2, // gravity
            velocity: { x: p.velocity.x * 0.99, y: p.velocity.y + 0.15 },
            rotation: p.rotation + 2,
            opacity: p.opacity - 0.005,
          }))
          .filter(p => p.opacity > 0 && p.y < window.innerHeight + 100)
      );
    }, 16);

    return () => clearInterval(interval);
  }, [spawnParticles]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            fontSize: '2rem',
            transform: `rotate(${p.rotation}deg)`,
            opacity: p.opacity,
            transition: 'opacity 0.1s linear',
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
};

export default ConfettiEffect;
