import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const education = portfolio.education || [];

function Education() {
  if (education.length === 0) return null;

  return (
    <section id="education" className="border-t border-line px-6 py-28 lg:px-10 lg:py-32">
      <ScrollReveal className="mx-auto max-w-[1400px]">
        <div className="grid items-end gap-10 border-b border-line pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-kicker mb-4">Foundation</p>
            <h2 className="section-title text-4xl md:text-5xl">Education</h2>
          </div>
          <div className="lg:col-span-8">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-5">
                  {edu.logo && (
                    <img
                      src={edu.logo}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-2xl border border-line bg-panel object-contain p-2"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-2xl font-bold text-snow md:text-3xl">
                      {edu.degree}
                    </h3>
                    <a
                      href={edu.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-medium text-sand hover:text-accent-bright"
                      data-cursor="hover"
                    >
                      {edu.school} ↗
                    </a>
                    <p className="mt-1 text-sm text-muted">{edu.location}</p>
                  </div>
                </div>
                <p className="font-display text-4xl font-bold text-white/10 sm:text-5xl">
                  {edu.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Education;
