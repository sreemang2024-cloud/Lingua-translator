const FEATURES = [
  {
    idx: '01',
    title: 'Auto language detection',
    body: 'Paste text without knowing its language — Lingua identifies it before translating, entirely offline.',
  },
  {
    idx: '02',
    title: 'Guest-safe history',
    body: 'Every translation is logged to your session automatically, no account needed, ready to revisit or clear.',
  },
  {
    idx: '03',
    title: 'Favorites library',
    body: 'Pin translation pairs you reuse often — phrasebook entries, recurring instructions, key vocabulary.',
  },
  {
    idx: '04',
    title: 'Native voice playback',
    body: 'Translated speech is read back in the target language\u2019s own voice, not a generic accent.',
  },
  {
    idx: '05',
    title: 'Provider fail-over',
    body: 'If a paid provider is briefly unavailable, Lingua degrades to a free provider automatically \u2014 never a dead button.',
  },
  {
    idx: '06',
    title: '24 languages, real scripts',
    body: 'Every selector shows the language\u2019s own script, not just an English transliteration.',
  },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Built around one workspace</div>
          <h2>Everything a translation needs, nothing it doesn't.</h2>
          <p className="lede">Six things Lingua does quietly, well, and consistently.</p>
        </div>

        <div className="features-grid reveal">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.idx}>
              <div className="idx mono">{f.idx}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
