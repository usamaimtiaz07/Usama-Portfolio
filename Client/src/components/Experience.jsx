import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const experience = portfolio.experience || [];

function Experience() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="py-24 px-6 border-t border-slate-700/50">
      <ScrollReveal className="max-w-4xl mx-auto">
        <h2 className="section-heading text-2xl md:text-3xl font-bold text-white mb-12">
          Experience
        </h2>
        <div className="space-y-10">
          {experience.map((job, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-800/40 backdrop-blur-sm p-6 md:p-8 border border-slate-600/50 shadow-sm card-lift"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <div className="flex items-center gap-4">
                  {job.logo && (
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-12 h-12 rounded-lg object-contain bg-white/5 shrink-0"
                    />
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {job.role}
                    </h3>
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 font-medium hover:text-indigo-300 hover:underline"
                    >
                      {job.company}
                    </a>
                    <p className="text-slate-500 text-sm mt-1">{job.location}</p>
                  </div>
                </div>
                <span className="text-slate-400 text-sm font-medium">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-2">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-2 text-slate-300 text-sm">
                    <span className="text-indigo-500 mt-1.5 shrink-0">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Experience;
