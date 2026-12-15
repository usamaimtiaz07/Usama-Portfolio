import { portfolio } from '../data/portfolio';

const { footer } = portfolio;

function Footer() {
  const year = new Date().getFullYear();
  const text = footer.text.replace('{year}', String(year));

  return (
    <footer className="border-t border-line px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#" className="font-display text-sm font-bold text-snow" data-cursor="hover">
          UI<span className="text-sand">.</span>
        </a>
        <p className="text-xs text-muted md:text-sm">{text}</p>
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-xs font-semibold tracking-wide text-muted uppercase transition hover:text-accent-bright"
          data-cursor="hover"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
