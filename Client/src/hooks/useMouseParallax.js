import { useState, useEffect } from 'react';

/**
 * Returns normalized mouse position for parallax (-1 to 1).
 * @param {number} factor - How much to dampen movement (e.g. 0.02 = subtle)
 */
export function useMouseParallax(factor = 0.02) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setPos({ x: x * factor, y: y * factor });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [factor]);

  return pos;
}
