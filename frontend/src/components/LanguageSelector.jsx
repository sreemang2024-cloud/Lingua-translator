export default function LanguageSelector({ languages, value, onChange, allowAuto = false, label }) {
  return (
    <label className="lang-picker">
      {label && <span className="sr-only">{label}</span>}
      <select
        className="lang-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label || 'Select language'}
      >
        {allowAuto && <option value="auto">Detect language</option>}
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name} · {l.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}
