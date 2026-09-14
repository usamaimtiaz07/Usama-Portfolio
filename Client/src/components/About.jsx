import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const { about, personal } = portfolio;

function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-line px-6 py-28 lg:px-10 lg:py-36">
      <p
        className="pointer-events-none absolute -right-4 top-16 font-display text-[clamp(6rem,18vw,14rem)] font-extrabold leading-none text-white/[0.03] select-none lg:right-10"
        aria-hidden
      >
        01
      </p>

      <ScrollReveal className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-kicker mb-4">About</p>
            <h2 className="section-title text-4xl md:text-5xl lg:text-6xl">
              Building ERP
              <br />
              <span className="text-sand">that ships.</span>
            </h2>
            <div className="mt-10 hidden lg:block">
              <img
                src={personal.image}
                alt={personal.name}
                className="h-48 w-40 rounded-2xl object-cover opacity-90 grayscale transition duration-700 hover:grayscale-0"
                onError={(e) => {
                  e.target.src =
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop';
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-xl leading-relaxed text-fog md:text-2xl md:leading-relaxed">
              {about.body.split('\n\n')[0]}
            </p>
            {about.body.split('\n\n')[1] && (
              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                {about.body.split('\n\n')[1]}
              </p>
            )}

            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {[
                { n: '02+', l: 'Years building' },
                { n: '05+', l: 'Enterprise clients' },
                { n: 'BC', l: 'Core specialty' },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-3xl font-bold text-snow md:text-4xl">{s.n}</p>
                  <p className="mt-1 text-sm text-muted">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default About;
