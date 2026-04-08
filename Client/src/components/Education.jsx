import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const education = portfolio.education || [];

function Education() {
  if (education.length === 0) return null;

  return (
    <section id="education" className="py-24 px-6 border-t border-slate-700/50">
      <ScrollReveal className="max-w-3xl mx-auto">
        <h2 className="section-heading text-2xl md:text-3xl font-bold text-white mb-10">
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-800/40 backdrop-blur-sm p-6 border border-slate-600/50 flex items-start gap-4 card-lift"
            >
              {edu.logo && (
                <img
                  src={edu.logo}
                  alt={edu.school}
                  className="w-14 h-14 rounded-lg object-contain bg-white/5 shrink-0"
                />
              )}
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-white">
                  {edu.degree}
                </h3>
                <a
                  href={edu.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 font-medium hover:text-indigo-300 hover:underline"
                >
                  {edu.school}
                </a>
                <p className="text-slate-400 text-sm mt-1">{edu.location}</p>
                <p className="text-slate-400 text-sm mt-2">Graduated {edu.year}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Education;
