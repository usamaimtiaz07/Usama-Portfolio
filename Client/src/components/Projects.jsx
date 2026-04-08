import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const projects = portfolio.projects || [];

function Projects() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="py-24 px-6 border-t border-slate-700/50">
      <ScrollReveal className="max-w-5xl mx-auto">
        <h2 className="section-heading text-2xl md:text-3xl font-bold text-white mb-4">
          Projects
        </h2>
        <p className="text-slate-300 mb-12 max-w-2xl">
          A selection of recent work. Each project reflects real-world problems solved with modern tools.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <article
              key={idx}
              className="group rounded-2xl overflow-hidden bg-slate-800/40 backdrop-blur-sm border border-slate-600/50 hover:shadow-xl hover:border-indigo-500/50 transition-all duration-300 card-lift"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {((project.link && project.link !== '#') || (project.github && project.github !== '#')) && (
                <div className="flex gap-3">
                  {project.link && project.link !== '#' && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 text-sm font-medium hover:underline inline-flex items-center gap-1"
                    >
                      Live
                      <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </a>
                  )}
                  {project.github && project.github !== '#' && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 text-sm font-medium hover:text-indigo-400"
                    >
                      Code
                    </a>
                  )}
                </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Projects;
