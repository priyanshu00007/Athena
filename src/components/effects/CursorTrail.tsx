import { useState, useEffect } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

interface Trail {
  x: number;
  y: number;
  id: number;
}

export default function CursorTrail() {
  const mousePos = useMousePosition();
  const [trails, setTrails] = useState<Trail[]>([]);

  useEffect(() => {
    setTrails(prev => {
      const newTrails = [...prev, { x: mousePos.x, y: mousePos.y, id: Date.now() }];
      return newTrails.slice(-8);
    });
  }, [mousePos]);

  return (
    <>
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="hidden md:block fixed pointer-events-none rounded-full transition-all duration-300"
          style={{
            left: trail.x,
            top: trail.y,
            width: `${8 - index}px`,
            height: `${8 - index}px`,
            background: `rgba(236, 72, 153, ${0.3 - index * 0.03})`,
            transform: 'translate(-50%, -50%)',
            opacity: 1 - index * 0.1,
          }}
        />
      ))}
    </>
  );
}
