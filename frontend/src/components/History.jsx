import { useEffect, useState, useCallback } from 'react';
import { api } from '../lib/api.js';

const MODE_LABEL = {
  text: 'Text',
  voice_to_text: 'Voice → Text',
  voice_to_voice: 'Voice → Voice',
};

export default function History({ languages, refreshKey, showToast }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await api.history();
      setItems(res.history || []);
    } catch {
      // Silent: history is a convenience layer, not core functionality
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load, refreshKey]);

  async function handleDelete(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    try {
      await api.deleteHistoryItem(id);
    } catch (err) {
      showToast(err.message);
      load();
    }
  }

  async function handleClear() {
    const prev = items;
    setItems([]);
    try {
      await api.clearHistory();
      showToast('History cleared');
    } catch (err) {
      showToast(err.message);
      setItems(prev);
    }
  }

  const langName = (code) => languages.find((l) => l.code === code)?.name || code;

  return (
    <section className="section" id="history">
      <div className="container">
        <div className="section-head reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, maxWidth: 'none' }}>
          <div>
            <div className="eyebrow">Session log</div>
            <h2>History</h2>
          </div>
          <button type="button" className="btn btn-outline" onClick={handleClear} disabled={!items.length}>
            Clear all
          </button>
        </div>

        <div className="panel reveal" style={{ padding: '8px 28px' }}>
          {isLoading ? (
            <div className="empty-state">Loading history…</div>
          ) : items.length === 0 ? (
            <div className="empty-state">No translations yet — try the text or voice tools above.</div>
          ) : (
            items.map((item) => (
              <div className="list-row" key={item.id}>
                <span className="tag">{MODE_LABEL[item.mode] || item.mode}</span>
                <span className="txt">
                  {item.sourceText}
                  <span className="mono" style={{ display: 'block', fontSize: 11, color: 'var(--ink-soft)', marginTop: 4 }}>
                    {langName(item.detectedLang || item.sourceLang)} → {langName(item.targetLang)}
                  </span>
                </span>
                <span className="txt muted">{item.translatedText}</span>
                <button type="button" className="btn-ghost mono" onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
