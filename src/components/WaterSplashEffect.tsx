import React, { useEffect, useRef } from 'react';

interface WaterSplashEffectProps {
  active: boolean;
  onComplete?: () => void;
  className?: string;
}

export const WaterSplashEffect: React.FC<WaterSplashEffectProps> = ({
  active,
  onComplete,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = canvas.offsetWidth || 300);
    const height = (canvas.height = canvas.offsetHeight || 300);

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      gravity: number;
    }[] = [];

    const centerX = width / 2;
    const centerY = height / 2;

    // Create 35 water droplet particles
    for (let i = 0; i < 35; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        radius: Math.random() * 5 + 2,
        color: ['#38bdf8', '#0284c7', '#7dd3fc', '#0284c7', '#ffffff'][
          Math.floor(Math.random() * 5)
        ],
        alpha: 1,
        gravity: 0.15,
      });
    }

    let animationFrameId: number;
    let ripples: { r: number; alpha: number }[] = [{ r: 5, alpha: 1 }];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render ripples
      ripples.forEach((ripple) => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, ripple.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${ripple.alpha})`;
        ctx.lineWidth = 3;
        ctx.stroke();
        ripple.r += 4;
        ripple.alpha -= 0.025;
      });

      // Render particles
      let activeParticles = 0;
      particles.forEach((p) => {
        if (p.alpha <= 0) return;
        activeParticles++;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
        ctx.globalAlpha = 1;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= 0.02;
      });

      if (activeParticles > 0 || ripples.some((r) => r.alpha > 0)) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        if (onComplete) onComplete();
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-50 w-full h-full ${className}`}
    />
  );
};
