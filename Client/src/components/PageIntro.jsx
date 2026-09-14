import { useEffect, useState } from 'react';

function PageIntro() {
  const [done, setDone] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setHide(true);
      setDone(true);
      return undefined;
    }

    document.body.classList.add('is-intro-locked');

    const t1 = window.setTimeout(() => setDone(true), 1400);
    const t2 = window.setTimeout(() => {
      setHide(true);
      document.body.classList.remove('is-intro-locked');
    }, 2100);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.classList.remove('is-intro-locked');
    };
  }, []);

  if (hide) return null;

  return (
    <div className={`page-intro ${done ? 'is-done' : ''}`} aria-hidden>
      <div className="text-center">
        <p className="intro-mark">
          <span>
            UI<span className="text-sand">.</span>
          </span>
        </p>
        <div className="intro-line mx-auto" />
        <p className="mt-4 text-[11px] font-semibold tracking-[0.28em] text-muted uppercase">
          Usama Imtiaz
        </p>
      </div>
    </div>
  );
}

export default PageIntro;
