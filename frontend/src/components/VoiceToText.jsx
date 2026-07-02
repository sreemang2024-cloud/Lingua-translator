import { useState } from 'react';
import { api } from '../lib/api.js';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';
import LanguageSelector from './LanguageSelector.jsx';

export default function VoiceToText({ languages, onTranslated, showToast }) {
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('fr');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sourceLocale = languages.find((l) => l.code === sourceLang)?.speechLocale || 'en-US';
  const { isSupported, isListening, transcript, interim, start, stop, reset } =
    useSpeechRecognition(sourceLocale);

  function handleMic() {
    if (isListening) {
      stop();
    } else {
      setOutput('');
      setError(null);
      start();
    }
  }

  async function handleTranslate() {
    if (!transcript.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.translate({
        text: transcript,
        sourceLang,
        targetLang,
        mode: 'voice_to_text',
      });
      setOutput(res.translatedText);
      onTranslated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopy() {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    showToast('Copied to clipboard');
  }

  function handleReset() {
    reset();
    setOutput('');
    setError(null);
  }

  if (!isSupported) {
    return (
      <div className="panel workspace reveal center">
        <p>Your browser doesn't support the Web Speech API. Try Chrome, Edge, or Safari on desktop.</p>
      </div>
    );
  }

  return (
    <div className="panel workspace reveal">
      <div className="workspace-head">
        <div className="lang-picker">
          <LanguageSelector languages={languages} value={sourceLang} onChange={setSourceLang} label="Speak in" />
          <span className="mono" style={{ color: 'var(--ink-soft)' }}>→</span>
          <LanguageSelector languages={languages} value={targetLang} onChange={setTargetLang} label="Translate to" />
        </div>
      </div>

      <div className="mic-stage">
        <button
          type="button"
          className={`btn-mic${isListening ? ' is-recording' : ''}`}
          onClick={handleMic}
          aria-pressed={isListening}
          aria-label={isListening ? 'Stop recording' : 'Start recording'}
        >
          {isListening ? '■' : '●'}
        </button>
        <span className="mic-status">{isListening ? 'Listening…' : 'Tap to speak'}</span>

        <div className="mic-transcript" aria-live="polite">
          {transcript || interim || <span style={{ color: 'var(--ink-soft)', fontStyle: 'italic' }}>Your speech will appear here as text.</span>}
          {interim && <span style={{ color: 'var(--ink-soft)' }}> {interim}</span>}
        </div>

        {output && (
          <div className="mic-transcript" style={{ borderStyle: 'solid', background: 'var(--paper-deep)' }}>
            {output}
          </div>
        )}

        {error && <p className="mono" style={{ color: 'var(--accent)', fontSize: 13 }}>{error}</p>}

        <div className="voice-controls">
          <button type="button" className="btn btn-outline" onClick={handleReset} disabled={!transcript && !output}>Reset</button>
          <button type="button" className="btn btn-accent" onClick={handleTranslate} disabled={!transcript.trim() || isLoading}>
            {isLoading ? 'Translating…' : 'Translate speech'}
          </button>
          <button type="button" className="btn btn-outline" onClick={handleCopy} disabled={!output}>Copy result</button>
        </div>
      </div>
    </div>
  );
}
