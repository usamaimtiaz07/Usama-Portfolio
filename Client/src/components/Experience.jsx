import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const experience = portfolio.experience || [];

function Experience() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="relative border-t border-line px-6 py-28 lg:px-10 lg:py-36">
      <p
        className="pointer-events-none absolute left-6 top-20 font-display text-[clamp(6rem,18vw,14rem)] font-extrabold leading-none text-white/[0.03] select-none lg:left-10"
        aria-hidden
      >
        02
      </p>

      <div className="relative mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-16 max-w-2xl lg:mb-24">
          <p className="section-kicker mb-4">Career</p>
          <h2 className="section-title text-4xl md:text-5xl lg:text-6xl">
            Where I&apos;ve
            <br />
            made impact.
          </h2>
        </ScrollReveal>

        <div className="space-y-0">
          {experience.map((job, idx) => (
            <ScrollReveal
              key={idx}
              stagger={idx * 80}
              className="group grid gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
            >
              <div className="lg:col-span-3">
                <p className="font-display text-sm font-semibold tracking-wide text-sand">
                  0{idx + 1}
                </p>
                <time className="mt-3 block text-sm text-muted">{job.period}</time>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>

              <div className="lg:col-span-4">
                <div className="flex items-start gap-4">
                  {job.logo && (
                    <img
                      src={job.logo}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-xl border border-line bg-panel object-contain p-1.5"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-2xl font-bold text-snow transition group-hover:text-accent-bright md:text-3xl">
                      {job.role}
                    </h3>
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-medium text-fog hover:text-sand"
                      data-cursor="hover"
                    >
                      {job.company} ↗
                    </a>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 lg:col-span-5">
                {job.points.slice(0, 5).map((point, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-px w-4 shrink-0 bg-sand" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
