import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TextTranslate from './components/TextTranslate.jsx';
import VoiceToText from './components/VoiceToText.jsx';
import VoiceToVoice from './components/VoiceToVoice.jsx';
import Features from './components/Features.jsx';
import History from './components/History.jsx';
import Favorites from './components/Favorites.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import { api } from './lib/api.js';
import { FALLBACK_LANGUAGES } from './lib/languages.js';
import { useTheme } from './hooks/useTheme.js';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  const [languages, setLanguages] = useState(FALLBACK_LANGUAGES);
  const [refreshKey, setRefreshKey] = useState(0);
  const [toast, setToast] = useState({ message: '', visible: false });
  const { theme, toggle } = useTheme();
  const toastTimer = useRef(null);
  const rootRef = useReveal([languages.length]);

  useEffect(() => {
    api.languages()
      .then((res) => { if (res.languages?.length) setLanguages(res.languages); })
      .catch(() => { /* fallback list already in state */ });
  }, []);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2600);
  }, []);

  const bumpRefresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  return (
    <div ref={rootRef}>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <Hero languageCount={languages.length} />

      <section className="section" id="text">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Mode 01</div>
            <h2>Text to text</h2>
            <p className="lede">Type or paste up to 2,000 characters. Auto-detect the source, or set it yourself.</p>
          </div>
          <TextTranslate languages={languages} onTranslated={bumpRefresh} showToast={showToast} />
        </div>
      </section>

      <section className="section" id="voice-text" style={{ background: 'var(--paper-deep)' }}>
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Mode 02</div>
            <h2>Voice to text</h2>
            <p className="lede">Speak naturally — Lingua transcribes it live, then translates it to the page.</p>
          </div>
          <VoiceToText languages={languages} onTranslated={bumpRefresh} showToast={showToast} />
        </div>
      </section>

      <section className="section" id="voice-voice">
        <div className="container">
          <div className="section-head reveal">
            <div className="eyebrow">Mode 03</div>
            <h2>Voice to voice</h2>
            <p className="lede">A full spoken exchange: talk in one language, hear it read back in another.</p>
          </div>
          <VoiceToVoice languages={languages} onTranslated={bumpRefresh} showToast={showToast} />
        </div>
      </section>

      <Features />
      <History languages={languages} refreshKey={refreshKey} showToast={showToast} />
      <Favorites languages={languages} refreshKey={refreshKey} showToast={showToast} />
      <Footer showToast={showToast} />

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
