import ScrollReveal from './ScrollReveal';
import { portfolio } from '../data/portfolio';

const { contact } = portfolio;

const contactItems = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: 'email' },
  { label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}`, icon: 'phone' },
  { label: 'Location', value: contact.location, href: null, icon: 'location' },
  { label: 'LinkedIn', value: 'Connect', href: contact.linkedin, icon: 'linkedin' },
];

const icons = {
  email: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  phone: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  location: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-slate-700/50">
      <ScrollReveal className="max-w-4xl mx-auto text-center">
        <h2 className="section-heading text-2xl md:text-3xl font-bold text-white mb-3">
          {contact.heading}
        </h2>
        <p className="text-slate-300 mb-12 max-w-md mx-auto">
          {contact.subtext}
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-12 text-left">
          {contactItems.map(({ label, value, href, icon }) => (
            <div
              key={label}
              className="flex items-start gap-4 p-6 rounded-2xl bg-slate-800/40 backdrop-blur-sm border border-slate-600/50 hover:border-indigo-500/50 transition-colors card-lift"
            >
              <span className="text-indigo-400 shrink-0">
                {icons[icon]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-white font-medium hover:text-indigo-400 transition-colors break-all inline-flex items-center gap-1"
                  >
                    {value}
                    {href.startsWith('http') && <span className="text-indigo-500">↗</span>}
                  </a>
                ) : (
                  <p className="text-white font-medium">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/25"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Send an email
        </a>
      </ScrollReveal>
    </section>
  );
}

export default Contact;
