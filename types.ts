
export interface Language {
  text: string;
  code: string;
}

export interface ConfettiParticle {
  id: number;
  emoji: string;
  x: number;
  y: number;
  rotation: number;
  velocity: { x: number; y: number };
  opacity: number;
}
