import { useEffect, useRef } from 'react';

export default function Float3DShape() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        mouseX.current = (e.clientX - rect.left) / rect.width;
        mouseY.current = (e.clientY - rect.top) / rect.height;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={canvasRef}
      className="relative h-96 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-slate-800 to-black"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10 opacity-50" />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Central cube wireframe */}
        <div className="relative h-48 w-48">
          {/* Outer rotating square */}
          <div
            className="absolute inset-0 border-2 border-cyan-400/30 rounded-lg"
            style={{
              transform: `rotateX(${mouseY.current * 20}deg) rotateY(${mouseX.current * 20}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Corner dots */}
            <div className="absolute top-0 left-0 h-2 w-2 bg-cyan-400 rounded-full blur-sm glow-accent" />
            <div className="absolute top-0 right-0 h-2 w-2 bg-emerald-400 rounded-full blur-sm glow-accent" />
            <div className="absolute bottom-0 left-0 h-2 w-2 bg-emerald-400 rounded-full blur-sm glow-accent" />
            <div className="absolute bottom-0 right-0 h-2 w-2 bg-cyan-400 rounded-full blur-sm glow-accent" />
          </div>

          {/* Inner rotating square */}
          <div
            className="absolute inset-8 border border-emerald-400/40 rounded-lg"
            style={{
              transform: `rotateX(${-mouseY.current * 15}deg) rotateY(${-mouseX.current * 15}deg)`,
              transformStyle: 'preserve-3d',
            }}
          />

          {/* Center sphere */}
          <div
            className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 shadow-lg shadow-cyan-400/20"
            style={{
              transform: `translate(-50%, -50%) scale(${1 + mouseX.current * 0.1 + mouseY.current * 0.1})`,
            }}
          />
        </div>
      </div>

      {/* Floating accent particles */}
      <div className="absolute top-1/4 left-1/4 h-1 w-1 bg-cyan-400 rounded-full animate-pulse opacity-70" />
      <div className="absolute top-1/3 right-1/4 h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse-soft opacity-60" />
      <div className="absolute bottom-1/4 right-1/3 h-1 w-1 bg-cyan-400 rounded-full animate-pulse opacity-50" />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="text-cyan-400" />
        </svg>
      </div>
    </div>
  );
}
