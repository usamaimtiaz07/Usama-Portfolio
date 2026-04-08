import ScrollReveal from './ScrollReveal';
import { useMouseParallax } from '../hooks/useMouseParallax';
import { portfolio } from '../data/portfolio';

const { personal } = portfolio;

function Hero() {
  const mouse = useMouseParallax(15);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* AI Robot background - mouse parallax */}
      <div
        className="hero-bg-float absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-200 ease-out"
        style={{
          backgroundImage: 'url(/assets/ai-robot-hero.png)',
          transform: `translate(${mouse.x}px, ${mouse.y}px)`,
        }}
      />
      <div className="absolute inset-0 bg-slate-900/80" />
      <div className="hero-glow-pulse absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-transparent to-cyan-600/10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/70 pointer-events-none" />

      {/* Floating orbs - parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="hero-orb absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-indigo-500/20 blur-[80px] transition-transform duration-200"
          style={{ transform: `translate(${mouse.x * 2}px, ${mouse.y * 2}px)` }}
        />
        <div
          className="hero-orb absolute top-[60%] right-[15%] w-96 h-96 rounded-full bg-cyan-600/15 blur-[100px] transition-transform duration-200"
          style={{ transform: `translate(${-mouse.x * 2}px, ${mouse.y * 1.5}px)` }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="hero-grid-pulse absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(rgba(99,102,241,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.4) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
        aria-hidden
      />
      <div className="hero-scanlines-crt absolute inset-0" aria-hidden />

      <ScrollReveal className="relative z-10 max-w-4xl mx-auto text-center pb-16">
        <div className="mb-8 flex justify-center">
          <img
            src={personal.image}
            alt={personal.name}
            className="w-32 h-32 rounded-full object-cover ring-4 ring-white/20 shadow-2xl shadow-black/30"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=256&h=256&fit=crop';
            }}
          />
        </div>
        <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">
          {personal.title}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          {personal.name}
        </h1>
        <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          {personal.tagline}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-500 text-white font-medium hover:bg-indigo-400 transition-colors shadow-lg shadow-indigo-500/30"
          >
            Get in Touch
          </a>
          {personal.resumeUrl && personal.resumeUrl !== '#' && (
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-slate-500 text-slate-200 font-medium hover:border-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Resume
            </a>
          )}
          {personal.linkedin && (
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 rounded-lg border-2 border-slate-500 text-slate-300 hover:border-indigo-400 hover:text-indigo-300 transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          )}
          {personal.github && personal.github !== 'https://github.com' && (
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 rounded-lg border-2 border-slate-500 text-slate-300 hover:border-indigo-400 hover:text-indigo-300 transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
          )}
        </div>
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-400 transition-colors text-sm"
          aria-label="Scroll to about"
        >
          <span>Scroll</span>
          <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </ScrollReveal>
    </section>
  );
}

export default Hero;
