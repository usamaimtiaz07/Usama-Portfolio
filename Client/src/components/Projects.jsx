import { useMemo, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import BrowserFrame from './BrowserFrame';
import { portfolio } from '../data/portfolio';

const projects = portfolio.projects || [];

const filters = [
  { id: 'all', label: 'All' },
  { id: 'bc', label: 'Business Central' },
  { id: 'dotnet', label: '.NET & CRM' },
  { id: 'mern', label: 'Full-Stack' },
];

const categoryLabels = {
  bc: 'Business Central',
  dotnet: '.NET & CRM',
  mern: 'Full-Stack',
};

function slugUrl(title) {
  return `usama.dev/${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function Projects() {
  const [active, setActive] = useState('all');

  const filtered = useMemo(() => {
    if (active === 'all') return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  if (projects.length === 0) return null;

  return (
    <section id="projects" className="relative border-t border-line px-6 py-28 lg:px-10 lg:py-36">
      <p
        className="pointer-events-none absolute -right-2 top-16 font-display text-[clamp(6rem,18vw,14rem)] font-extrabold leading-none text-white/[0.03] select-none"
        aria-hidden
      >
        03
      </p>

      <div className="relative mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-12 flex flex-col gap-8 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="section-kicker mb-4">Selected work</p>
            <h2 className="section-title text-4xl md:text-5xl lg:text-6xl">
              More builds
              <br />
              <span className="text-fog/35">& experiments.</span>
            </h2>
          </div>

          <div
            className="inline-flex self-start rounded-full border border-line bg-panel/40 p-1"
            role="tablist"
            aria-label="Filter projects"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active === f.id}
                onClick={() => setActive(f.id)}
                data-cursor="hover"
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active === f.id ? 'bg-sand text-ink' : 'text-muted hover:text-snow'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="space-y-0">
          {filtered.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <ScrollReveal
                key={`${project.title}-${idx}`}
                stagger={40}
                className="project-row group grid items-center gap-8 border-t border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <div
                  className={`relative lg:col-span-7 ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <BrowserFrame
                    src={project.image}
                    url={slugUrl(project.title)}
                    alt=""
                  />
                  <span className="absolute left-4 top-14 rounded-full bg-ink/75 px-3 py-1 text-[10px] font-semibold tracking-widest text-sand uppercase backdrop-blur-md lg:top-16">
                    {categoryLabels[project.category] || project.category}
                  </span>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    reverse ? 'lg:order-1 lg:text-right' : 'lg:order-2'
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-sand">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold text-snow transition group-hover:text-accent-bright md:text-4xl">
                    {project.title}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed text-muted md:text-base ${
                      reverse ? 'lg:ml-auto' : ''
                    } max-w-md`}
                  >
                    {project.description}
                  </p>
                  <p
                    className={`mt-5 text-[11px] font-medium tracking-wide text-fog/70 ${
                      reverse ? 'lg:ml-auto' : ''
                    }`}
                  >
                    {project.tags.join(' · ')}
                  </p>
                  {((project.link && project.link !== '#') ||
                    (project.github && project.github !== '#')) && (
                    <div
                      className={`mt-6 flex gap-5 ${
                        reverse ? 'lg:justify-end' : ''
                      }`}
                    >
                      {project.link && project.link !== '#' && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-sand hover:underline"
                          data-cursor="hover"
                        >
                          Live →
                        </a>
                      )}
                      {project.github && project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-muted hover:text-snow"
                          data-cursor="hover"
                        >
                          Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
