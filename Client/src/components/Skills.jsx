import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const skills = portfolio.skills || [];
const skillsByCategory = portfolio.skillsByCategory || null;

function Skills() {
  if (skills.length === 0 && !skillsByCategory) return null;

  return (
    <section id="skills" className="py-24 px-6 border-t border-slate-700/50">
      <ScrollReveal className="max-w-4xl mx-auto">
        <h2 className="section-heading text-2xl md:text-3xl font-bold text-white mb-10">
          Skills
        </h2>

        {skillsByCategory && Object.keys(skillsByCategory).length > 0 ? (
          <div className="space-y-8">
            {Object.entries(skillsByCategory).map(([category, list]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((skill) => (
                    <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-slate-800/50 text-slate-200 border border-slate-600/50 hover:border-indigo-500/50 hover:text-indigo-300 hover:scale-105 transition-all duration-200 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-200 border border-slate-600/50 hover:border-indigo-500/50 hover:text-indigo-300 hover:scale-105 transition-all duration-200 text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}

export default Skills;
