import { useState } from 'react';
import { api } from '../lib/api.js';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis.js';
import LanguageSelector from './LanguageSelector.jsx';

export default function VoiceToVoice({ languages, onTranslated, showToast }) {
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [autoSpeak, setAutoSpeak] = useState(true);

  const sourceLocale = languages.find((l) => l.code === sourceLang)?.speechLocale || 'en-US';
  const targetLocale = languages.find((l) => l.code === targetLang)?.speechLocale || 'es-ES';

  const { isSupported, isListening, transcript, interim, start, stop, reset } =
    useSpeechRecognition(sourceLocale);
  const { isSupported: ttsSupported, isSpeaking, speak, cancel } = useSpeechSynthesis();

  function handleMic() {
    if (isListening) {
      stop();
      if (transcript.trim()) handleTranslateAndSpeak(transcript);
    } else {
      setOutput('');
      setError(null);
      reset();
      start();
    }
  }

  async function handleTranslateAndSpeak(text) {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.translate({
        text,
        sourceLang,
        targetLang,
        mode: 'voice_to_voice',
      });
      setOutput(res.translatedText);
      onTranslated?.();
      if (autoSpeak && ttsSupported) speak(res.translatedText, targetLocale);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleReplay() {
    if (output) speak(output, targetLocale);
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
          <LanguageSelector languages={languages} value={targetLang} onChange={setTargetLang} label="Hear in" />
        </div>
        <label className="mono" style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ink-soft)' }}>
          <input type="checkbox" checked={autoSpeak} onChange={(e) => setAutoSpeak(e.target.checked)} />
          Speak result automatically
        </label>
      </div>

      <div className="mic-stage">
        <button
          type="button"
          className={`btn-mic${isListening ? ' is-recording' : ''}`}
          onClick={handleMic}
          aria-pressed={isListening}
          aria-label={isListening ? 'Stop and translate' : 'Start speaking'}
        >
          {isListening ? '■' : '●'}
        </button>
        <span className="mic-status">
          {isListening ? 'Listening — tap to finish' : isLoading ? 'Translating…' : 'Tap to speak'}
        </span>

        <div className="mic-transcript" aria-live="polite">
          {transcript || interim || <span style={{ color: 'var(--ink-soft)', fontStyle: 'italic' }}>What you say will appear here.</span>}
        </div>

        {output && (
          <div className="mic-transcript" style={{ borderStyle: 'solid', background: 'var(--paper-deep)' }}>
            {output}
          </div>
        )}

        {error && <p className="mono" style={{ color: 'var(--accent)', fontSize: 13 }}>{error}</p>}

        <div className="voice-controls">
          <button type="button" className="btn btn-outline" onClick={handleReplay} disabled={!output}>
            {isSpeaking ? 'Speaking…' : '▶ Replay translation'}
          </button>
          <button type="button" className="btn btn-outline" onClick={cancel} disabled={!isSpeaking}>Stop voice</button>
          <button
            type="button"
            className="btn btn-ghost mono"
            onClick={async () => { if (output) { await navigator.clipboard.writeText(output); showToast('Copied to clipboard'); } }}
            disabled={!output}
          >
            Copy text
          </button>
        </div>
      </div>
    </div>
  );
}
