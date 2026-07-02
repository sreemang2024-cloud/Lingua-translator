import { useState } from 'react';
import { api } from '../lib/api.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Footer({ showToast }) {
  const [email, setEmail] = useState('');

  function handleNotifySubmit(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      showToast('Enter a valid email address');
      return;
    }
    const subject = encodeURIComponent('Notify me — Lingua updates');
    const body = encodeURIComponent(`Please add ${email} to the Lingua updates list.`);
    window.location.href = `mailto:hello@lingua.app?subject=${subject}&body=${body}`;
    showToast('Opening your mail client…');
    setEmail('');
  }

  async function handleExportHistory() {
    try {
      const res = await api.history();
      const blob = new Blob([JSON.stringify(res.history, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'lingua-history.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('History exported');
    } catch (err) {
      showToast(err.message);
    }
  }

  async function handleClearAll() {
    try {
      await api.clearHistory();
      showToast('History cleared');
    } catch (err) {
      showToast(err.message);
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Lingua</h3>
            <p>A single, fluid workspace for text, voice, and speech translation — built to feel instant and stay out of your way.</p>
            <form className="footer-newsletter mt-24" onSubmit={handleNotifySubmit}>
              <input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                required
              />
              <button type="submit">Notify me</button>
            </form>
          </div>

          <div className="footer-col">
            <h4>Workspace</h4>
            <ul>
              <li><a href="#text">Text translation</a></li>
              <li><a href="#voice-text">Voice → Text</a></li>
              <li><a href="#voice-voice">Voice → Voice</a></li>
              <li><a href="#features">Features</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Your data</h4>
            <ul>
              <li><a href="#history">History</a></li>
              <li><a href="#favorites">Favorites</a></li>
              <li><button type="button" onClick={handleExportHistory}>Export history (.json)</button></li>
              <li><button type="button" onClick={handleClearAll}>Clear my history</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Reference</h4>
            <ul>
              <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API" target="_blank" rel="noreferrer">Web Speech API docs</a></li>
              <li><a href="https://cloud.google.com/translate/docs" target="_blank" rel="noreferrer">Translation provider docs</a></li>
              <li><a href="#top">Back to top ↑</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Lingua. All translations processed live, nothing stored beyond your session.</span>
          <a href="#top" className="to-top" aria-label="Back to top">↑</a>
        </div>
      </div>
    </footer>
  );
}
