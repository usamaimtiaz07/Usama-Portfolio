import { useEffect, useState } from 'react';
import BrowserFrame from './BrowserFrame';
import { portfolio } from '../data/portfolio';

const featured = portfolio.featured;

function FeaturedCaseStudy() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!featured?.steps?.length) return undefined;

    const nodes = Array.from(document.querySelectorAll('[data-featured-step]'));
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-featured-step'));
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { threshold: 0.55, rootMargin: '-10% 0px -25% 0px' }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  if (!featured) return null;

  return (
    <section
      id="featured"
      className="featured-sticky-wrap border-t border-line"
      aria-label="Featured case study"
    >
      <div className="mx-auto grid max-w-[1400px] px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="featured-sticky-panel lg:col-span-6">
          <div className="w-full py-10 lg:py-0">
            <p className="section-kicker mb-4">{featured.eyebrow}</p>
            <h2 className="section-title mb-8 max-w-md text-3xl md:text-4xl lg:text-5xl">
              {featured.title}
            </h2>
            <BrowserFrame src={featured.image} url={featured.url} alt="" />

            <div className="mt-8 hidden gap-2 lg:flex">
              {featured.steps.map((step, i) => (
                <div
                  key={step.label}
                  className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                    i <= active ? 'bg-sand' : 'bg-line'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="featured-steps lg:col-span-6">
          {featured.steps.map((step, i) => (
            <article
              key={step.label}
              data-featured-step={i}
              className="featured-step"
            >
              <div
                className={`max-w-lg transition-all duration-500 ${
                  active === i ? 'opacity-100 translate-y-0' : 'opacity-50 lg:opacity-40'
                }`}
              >
                <p className="font-display text-sm font-semibold tracking-wide text-sand">
                  {String(i + 1).padStart(2, '0')} — {step.label}
                </p>
                <h3 className="mt-4 font-display text-3xl font-bold text-snow md:text-4xl lg:text-5xl">
                  {step.heading}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
                  {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCaseStudy;
