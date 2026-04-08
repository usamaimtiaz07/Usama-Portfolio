import { useScrollReveal } from '../hooks/useScrollReveal';

function ScrollReveal({ children, className = '', stagger = 0, as: Component = 'div' }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

  return (
    <Component
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={stagger ? { transitionDelay: `${stagger}ms` } : undefined}
    >
      {children}
    </Component>
  );
}

export default ScrollReveal;
