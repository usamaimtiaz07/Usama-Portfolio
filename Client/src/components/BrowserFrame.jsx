function BrowserFrame({ src, alt = '', url = 'usama.dev/work' }) {
  return (
    <div className="browser-frame">
      <div className="browser-chrome">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
        <div className="browser-url">{url}</div>
      </div>
      <div className="browser-screen">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}

export default BrowserFrame;
