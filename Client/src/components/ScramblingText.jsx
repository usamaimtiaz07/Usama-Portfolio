import { useState, useEffect } from 'react';

const CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function ScramblingText({ text, className = '', speed = 60, delay = 0 }) {
  const [display, setDisplay] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const len = text.length;
    const interval = setInterval(() => {
      if (i < len) {
        const revealed = text.slice(0, i);
        const scramble = Array(len - i)
          .fill(0)
          .map(() => CHARS[Math.floor(Math.random() * CHARS.length)])
          .join('');
        setDisplay(revealed + scramble);
        i++;
      } else {
        setDisplay(text);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started]);

  return <span className={className}>{started ? display : '\u00A0'.repeat(text.length)}</span>;
}

export default ScramblingText;
