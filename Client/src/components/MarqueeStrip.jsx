const ITEMS = [
  'Dynamics 365 BC',
  'AL Extensions',
  'Power Automate',
  'Agentic AI',
  '.NET',
  'CRM',
  'REST · OAuth 2.0',
  'RDLC Reports',
  'Cloud Migration',
  'Payroll Modules',
  'MERN Stack',
  'Azure DevOps',
];

function MarqueeStrip() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-line bg-ink-soft/80 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent" />
      <div className="marquee-track gap-10 px-6">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display shrink-0 text-sm font-semibold tracking-wide text-fog/80 md:text-base"
          >
            {item}
            <span className="ml-10 text-sand/70">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default MarqueeStrip;
