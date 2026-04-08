import { useState, useEffect } from 'react';

/**
 * Types text character by character. Optional blinking cursor and onComplete callback.
 */
function Typewriter({ text, speed = 40, delay = 0, className = '', cursor = true, onComplete }) {
  const [display, setDisplay] = useState('');
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const len = text.length;
    const interval = setInterval(() => {
      if (i <= len) {
        setDisplay(text.slice(0, i));
        i++;
      } else {
        setDone(true);
        onComplete?.();
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started, onComplete]);

  return (
    <span className={className}>
      {display}
      {cursor && !done && <span className="animate-cursor-blink inline-block w-0.5 h-4 align-middle bg-emerald-400 ml-0.5" />}
    </span>
  );
}

export default Typewriter;
