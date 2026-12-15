import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const skills = portfolio.skills || [];
const skillsByCategory = portfolio.skillsByCategory || null;

function Skills() {
  if (skills.length === 0 && !skillsByCategory) return null;

  const entries = skillsByCategory
    ? Object.entries(skillsByCategory)
    : [['Skills', skills]];

  return (
    <section id="skills" className="relative border-t border-line px-6 py-28 lg:px-10 lg:py-36">
      <p
        className="pointer-events-none absolute left-6 top-16 font-display text-[clamp(6rem,18vw,14rem)] font-extrabold leading-none text-white/[0.03] select-none"
        aria-hidden
      >
        04
      </p>

      <div className="relative mx-auto max-w-[1400px]">
        <ScrollReveal className="mb-16 max-w-xl lg:mb-20">
          <p className="section-kicker mb-4">Toolkit</p>
          <h2 className="section-title text-4xl md:text-5xl lg:text-6xl">
            Skills that
            <br />
            scale systems.
          </h2>
        </ScrollReveal>

        <div className="space-y-0">
          {entries.map(([category, list], idx) => (
            <ScrollReveal
              key={category}
              stagger={idx * 60}
              className="grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:items-start lg:py-10"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-display text-sm font-semibold text-sand">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl font-bold text-snow md:text-2xl">
                  {category}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-x-3 gap-y-2 lg:col-span-8">
                {list.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line px-4 py-2 text-sm text-fog transition hover:border-accent/50 hover:text-snow"
                  >
                    {skill}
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

export default Skills;
