import { useState } from 'react';
import { api } from '../lib/api.js';
import LanguageSelector from './LanguageSelector.jsx';

const MAX_CHARS = 2000;

export default function TextTranslate({ languages, onTranslated, showToast }) {
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('hi');
  const [sourceText, setSourceText] = useState('');
  const [output, setOutput] = useState('');
  const [detected, setDetected] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const canSwap = sourceLang !== 'auto';

  async function handleTranslate() {
    if (!sourceText.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.translate({
        text: sourceText,
        sourceLang,
        targetLang,
        mode: 'text',
      });
      setOutput(res.translatedText);
      setDetected(res.detectedLang);
      onTranslated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSwap() {
    if (!canSwap) return;
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(output);
    setOutput(sourceText);
  }

  async function handleCopy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    showToast('Copied to clipboard');
  }

  async function handleSave() {
    if (!output || !sourceText) return;
    try {
      await api.addFavorite({
        sourceLang: detected || (sourceLang === 'auto' ? 'en' : sourceLang),
        targetLang,
        sourceText,
        translatedText: output,
      });
      showToast('Saved to favorites');
    } catch (err) {
      showToast(err.message);
    }
  }

  function handleClear() {
    setSourceText('');
    setOutput('');
    setDetected(null);
    setError(null);
  }

  return (
    <div className="panel workspace reveal">
      <div className="workspace-head">
        <div className="lang-picker">
          <LanguageSelector
            languages={languages}
            value={sourceLang}
            onChange={setSourceLang}
            allowAuto
            label="Source language"
          />
          <button type="button" className="swap-btn" onClick={handleSwap} disabled={!canSwap} aria-label="Swap languages" title="Swap languages">
            ⇄
          </button>
          <LanguageSelector languages={languages} value={targetLang} onChange={setTargetLang} label="Target language" />
        </div>
        {detected && sourceLang === 'auto' && (
          <span className="mono" style={{ fontSize: 12, color: 'var(--ink-soft)' }}>
            Detected: {languages.find((l) => l.code === detected)?.name || detected}
          </span>
        )}
      </div>

      <div className="text-grid">
        <div className="text-col">
          <label htmlFor="source-text">Type or paste text</label>
          <textarea
            id="source-text"
            className="field"
            value={sourceText}
            maxLength={MAX_CHARS}
            placeholder="Enter text to translate…"
            onChange={(e) => setSourceText(e.target.value)}
          />
          <div className="field-foot">
            <span>{sourceText.length} / {MAX_CHARS}</span>
            <button type="button" className="btn-ghost mono" onClick={handleClear} disabled={!sourceText}>Clear</button>
          </div>
        </div>

        <div className="text-col">
          <label htmlFor="output-text">Translation</label>
          <div id="output-text" className={`output-box${!output ? ' is-empty' : ''}`}>
            {isLoading ? 'Translating…' : output || 'Your translation will appear here.'}
          </div>
          <div className="field-foot">
            <span>{error ? <span style={{ color: 'var(--accent)' }}>{error}</span> : '\u00A0'}</span>
            <div className="tool-row">
              <button type="button" className="btn-ghost mono" onClick={handleCopy} disabled={!output}>Copy</button>
              <button type="button" className="btn-ghost mono" onClick={handleSave} disabled={!output}>Save</button>
            </div>
          </div>
        </div>
      </div>

      <div className="workspace-actions">
        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-soft)' }}>
          Powered by live translation API
        </span>
        <button type="button" className="btn btn-accent" onClick={handleTranslate} disabled={isLoading || !sourceText.trim()}>
          {isLoading ? 'Translating…' : 'Translate'}
        </button>
      </div>
    </div>
  );
}
