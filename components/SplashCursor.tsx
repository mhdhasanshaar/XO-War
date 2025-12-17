
import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

const SplashCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>(0);
  const particles = useRef<Particle[]>([]);
  
  // Configuration
  const PARTICLE_COUNT = 3; // Particles to spawn per event
  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b']; // Neon palette matches game theme
  const FRICTION = 0.95;
  const GRAVITY = 0; // No gravity for a floating/fluid feel
  const DECAY = 0.015;
  const MIN_SIZE = 2;
  const MAX_SIZE = 6;
  
  const initParticle = (x: number, y: number): Particle => {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 2 + 1; // Random speed
    
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE,
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle Resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    // Event Listeners for spawning particles
    const spawnParticles = (x: number, y: number) => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.current.push(initParticle(x, y));
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      spawnParticles(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      spawnParticles(touch.clientX, touch.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Animation Loop
    const animate = () => {
      // Clear with a slight fade trail effect (optional, but clearing fully is cleaner for this style)
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Use 'lighter' composite for that neon glow effect
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < particles.current.length; i++) {
        const p = particles.current[i];
        
        // Update Physics
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        p.vy += GRAVITY;
        p.life -= DECAY;

        // Draw
        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          // You can use rgba to fade opacity with life as well
          ctx.fill();
        } else {
          // Remove dead particles
          particles.current.splice(i, 1);
          i--;
        }
      }

      // Reset composite for next frame (though we clear, it's good practice)
      ctx.globalCompositeOperation = 'source-over';
      
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ touchAction: 'none' }}
    />
  );
};

export default SplashCursor;
