import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const { contact } = portfolio;

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line px-6 py-28 lg:px-10 lg:py-40">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,201,160,0.1),transparent_55%)]"
        aria-hidden
      />

      <ScrollReveal className="relative mx-auto max-w-[1400px] text-center">
        <p className="section-kicker mb-6">Contact</p>
        <h2 className="giant-type mx-auto max-w-5xl text-[clamp(3rem,10vw,8rem)] text-snow">
          Let&apos;s build
          <br />
          <span className="text-sand">something real.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-base text-muted md:text-lg">
          {contact.subtext}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-sand px-8 py-4 text-sm font-semibold text-ink transition hover:bg-accent-bright"
            data-cursor="hover"
          >
            {contact.email}
          </a>
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-snow transition hover:border-sand/60"
              data-cursor="hover"
            >
              LinkedIn
            </a>
          )}
        </div>

        <div className="mx-auto mt-16 flex max-w-2xl flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">Phone</p>
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="mt-1 inline-block text-sm text-fog hover:text-sand"
              data-cursor="hover"
            >
              {contact.phone}
            </a>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">Location</p>
            <p className="mt-1 text-sm text-fog">{contact.location}</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Contact;
