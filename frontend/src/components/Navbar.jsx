export default function Navbar({ theme, onToggleTheme }) {
  const links = [
    { href: '#text', label: 'Text' },
    { href: '#voice-text', label: 'Voice → Text' },
    { href: '#voice-voice', label: 'Voice → Voice' },
    { href: '#history', label: 'History' },
    { href: '#favorites', label: 'Favorites' },
  ];

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <span className="mark">L</span>
          Lingua
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="theme-toggle" role="group" aria-label="Theme">
            <button
              type="button"
              className={theme === 'light' ? 'is-active' : ''}
              onClick={() => theme === 'dark' && onToggleTheme()}
              aria-pressed={theme === 'light'}
              title="Light mode"
            >
              ☼
            </button>
            <button
              type="button"
              className={theme === 'dark' ? 'is-active' : ''}
              onClick={() => theme === 'light' && onToggleTheme()}
              aria-pressed={theme === 'dark'}
              title="Dark mode"
            >
              ●
            </button>
          </div>
          <a href="#text" className="btn btn-accent">Start translating</a>
        </div>
      </div>
    </header>
  );
}
