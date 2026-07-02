import { useEffect, useState, useCallback } from 'react';
import { api } from '../lib/api.js';

export default function Favorites({ languages, refreshKey, showToast }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await api.favorites();
      setItems(res.favorites || []);
    } catch {
      // Silent: favorites is a convenience layer, not core functionality
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load, refreshKey]);

  async function handleDelete(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    try {
      await api.deleteFavorite(id);
      showToast('Removed from favorites');
    } catch (err) {
      showToast(err.message);
      load();
    }
  }

  const langName = (code) => languages.find((l) => l.code === code)?.name || code;

  return (
    <section className="section" id="favorites">
      <div className="container">
        <div className="section-head reveal">
          <div className="eyebrow">Saved pairs</div>
          <h2>Favorites</h2>
          <p className="lede">Translation pairs you've pinned from the text tool above, ready to reuse.</p>
        </div>

        <div className="panel reveal" style={{ padding: '8px 28px' }}>
          {isLoading ? (
            <div className="empty-state">Loading favorites…</div>
          ) : items.length === 0 ? (
            <div className="empty-state">Nothing saved yet — hit "Save" on a text translation to pin it here.</div>
          ) : (
            items.map((item) => (
              <div className="list-row" key={item.id}>
                <span className="tag">{langName(item.sourceLang)} → {langName(item.targetLang)}</span>
                <span className="txt">{item.sourceText}</span>
                <span className="txt muted">{item.translatedText}</span>
                <button type="button" className="btn-ghost mono" onClick={() => handleDelete(item.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
