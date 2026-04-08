import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const { about } = portfolio;

function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-slate-700/50">
      <ScrollReveal className="max-w-3xl mx-auto">
        <h2 className="section-heading text-2xl md:text-3xl font-bold text-white mb-6">
          {about.heading}
        </h2>
        <div className="rounded-2xl bg-slate-800/40 backdrop-blur-sm p-8 border border-slate-600/50 card-lift">
          <p className="text-slate-300 leading-relaxed whitespace-pre-line">
            {about.body}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default About;
