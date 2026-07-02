const RIBBON_WORDS = [
  { word: 'Translate', code: 'EN' },
  { word: 'अनुवाद करें', code: 'HI' },
  { word: 'Traduire', code: 'FR' },
  { word: 'Übersetzen', code: 'DE' },
  { word: '翻訳する', code: 'JA' },
  { word: 'ترجم', code: 'AR' },
  { word: 'Traducir', code: 'ES' },
  { word: '翻译', code: 'ZH' },
  { word: '번역하다', code: 'KO' },
  { word: 'Перевести', code: 'RU' },
];

export default function Hero({ languageCount }) {
  const loopWords = [...RIBBON_WORDS, ...RIBBON_WORDS];

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div className="reveal is-visible">
            <div className="eyebrow">Text · Voice · Speech, one workspace</div>
            <h1>
              Say it once.<br />Hear it in <em>every</em> tongue.
            </h1>
            <p className="lede">
              Lingua turns typed words, spoken sentences, and full conversations into
              accurate translations — read them, or let them speak back.
            </p>
            <div className="hero-cta">
              <a href="#text" className="btn btn-accent">Try text translation</a>
              <a href="#voice-voice" className="btn btn-outline">Try voice → voice</a>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <div className="num">{languageCount || 24}</div>
                <div className="label">Languages</div>
              </div>
              <div className="stat">
                <div className="num">3</div>
                <div className="label">Translation modes</div>
              </div>
              <div className="stat">
                <div className="num">0ms</div>
                <div className="label">Setup required</div>
              </div>
            </div>
          </div>

          <div className="reveal is-visible" style={{ transitionDelay: '80ms' }}>
            <HeroDemoCard />
          </div>
        </div>
      </div>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {loopWords.map((w, i) => (
            <span className="ribbon-word" key={i}>
              <span>{w.code}</span>{w.word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroDemoCard() {
  return (
    <div className="panel workspace" style={{ padding: 26 }}>
      <div className="workspace-head" style={{ borderBottom: 'none', marginBottom: 14, paddingBottom: 0 }}>
        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-soft)' }}>ENGLISH → TAMIL</span>
        <span className="mono" style={{ fontSize: 12, color: 'var(--accent)' }}>● live</span>
      </div>
      <hr className="hairline" style={{ marginBottom: 18 }} />
      <p style={{ fontSize: 17, lineHeight: 1.6 }}>“Could you tell me where the nearest station is?”</p>
      <div style={{ margin: '18px 0', height: 1, background: 'var(--line)' }} />
      <p style={{ fontSize: 17, lineHeight: 1.6, fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
        “அருகிலுள்ள நிலையம் எங்கே என்று சொல்ல முடியுமா?”
      </p>
    </div>
  );
}
