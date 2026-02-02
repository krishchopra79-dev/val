
import React, { useState, useEffect } from 'react';

const CupidCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '64px',
        height: '64px',
        pointerEvents: 'none',
        zIndex: 9999,
        // The heart tip in the SVG is at the top right. 
        // We offset so that specific point is the cursor tip.
        transform: `translate(${position.x}px, ${position.y}px) translate(-48px, -12px) scale(${isClicking ? 0.85 : 1})`,
        transition: 'transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.2))',
        }}
      >
        {/* Bow Frame */}
        <path
          d="M25 25C40 30 70 50 75 75"
          stroke="#454545"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M25 25C45 35 65 60 75 75"
          stroke="#FEE48A"
          strokeWidth="6"
          strokeLinecap="round"
        />
        
        {/* Bow String */}
        <path
          d="M25 25L35 60L75 75"
          stroke="#454545"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Arrow Shaft */}
        <line
          x1="30"
          y1="70"
          x2="65"
          y2="35"
          stroke="#454545"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Arrow Fletching (Back) */}
        <path
          d="M25 75L38 72L35 60L22 63L25 75Z"
          fill="#E98094"
          stroke="#454545"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Arrow Tip (Heart) */}
        <path
          d="M60 30C60 25 65 22 70 22C75 22 78 26 78 30C78 35 70 42 65 45C60 42 52 35 52 30C52 26 55 22 60 22C65 22 60 25 60 30Z"
          fill="#E98094"
          stroke="#454545"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Reflection on Heart */}
        <path
          d="M72 26C74 26 75 27 75 29"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Small Details from Image */}
        <circle cx="85" cy="45" r="5" fill="#E98094" stroke="#454545" strokeWidth="3" />
        
        {/* Sparkle */}
        <path
          d="M15 55L18 58M15 61L18 58M18 58L21 61M18 58L21 55"
          stroke="#454545"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default CupidCursor;
