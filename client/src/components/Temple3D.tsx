import { useEffect, useRef } from 'react';

export default function Temple3D() {
  const templeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!templeRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xRotation = ((clientY / innerHeight) - 0.5) * 20;
      const yRotation = ((clientX / innerWidth) - 0.5) * 20;
      templeRef.current.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-1000">
      <div
        ref={templeRef}
        className="temple-3d transition-transform duration-300 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="temple-structure relative" style={{ transformStyle: 'preserve-3d' }}>
          <div className="temple-base absolute inset-0 flex items-end justify-center">
            <div className="w-48 h-64 relative" style={{ transformStyle: 'preserve-3d' }}>
              <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-chart-2/80 to-chart-2/60 backdrop-blur-sm rounded-b-lg border border-chart-2/40" style={{ transform: 'translateZ(0px)' }}></div>
              
              <div className="absolute bottom-12 w-full h-40 bg-gradient-to-br from-chart-2/70 via-chart-2/50 to-chart-2/60 backdrop-blur-md border border-chart-2/30 rounded-t-sm" style={{ transform: 'translateZ(10px)' }}>
                <div className="absolute inset-2 border-2 border-chart-2/40 rounded-sm"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-16 bg-gradient-to-b from-chart-2 to-chart-2/80 rounded-md shadow-lg"></div>
              </div>
              
              <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-32 h-0 border-l-[64px] border-r-[64px] border-b-[48px] border-l-transparent border-r-transparent border-b-chart-2/70" style={{ transform: 'translateZ(20px)' }}></div>
              
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-4 h-16 bg-gradient-to-t from-chart-2 to-chart-2/60 rounded-t-full" style={{ transform: 'translateZ(25px)' }}>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-chart-2 rounded-full shadow-lg shadow-chart-2/50 animate-pulse"></div>
              </div>
              
              <div className="absolute bottom-0 -left-4 w-4 h-64 bg-gradient-to-r from-chart-2/40 to-transparent" style={{ transform: 'rotateY(-90deg) translateZ(96px)' }}></div>
              <div className="absolute bottom-0 -right-4 w-4 h-64 bg-gradient-to-l from-chart-2/40 to-transparent" style={{ transform: 'rotateY(90deg) translateZ(96px)' }}></div>
            </div>
          </div>
        </div>
        
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-chart-2 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: Math.random() * 0.6 + 0.2,
              transform: `translateZ(${Math.random() * 50}px)`,
            }}
          ></div>
        ))}
      </div>
      
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
}
