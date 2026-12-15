import {LANGUAGE_OPTIONS, THEME_OPTIONS, TRANSLATIONS} from '../i18n/translations';
import {LanguageCode, ThemeId} from '../types/jewelry';

interface ThemeLanguageControlsProps {
  theme: ThemeId;
  language: LanguageCode;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  compact?: boolean;
}

export function ThemeLanguageControls({
  theme,
  language,
  onChangeTheme,
  onChangeLanguage,
  compact = false,
}: ThemeLanguageControlsProps) {
  const t = TRANSLATIONS[language].preferences;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${
        compact ? 'text-xs' : 'text-xs'
      }`}
    >
      {/* Theme Selector */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="tracking-[0.12em] text-[var(--text-secondary)] uppercase whitespace-nowrap shrink-0">
          {t.themeLabel}:
        </span>
        <div
          role="group"
          aria-label={t.themeLabel}
          className="flex flex-wrap items-center gap-1.5"
        >
          {THEME_OPTIONS.map((option) => {
            const active = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeTheme(option.id)}
                className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[var(--text-primary)] bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium'
                    : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 border border-black/20"
                  style={{
                    background: `linear-gradient(135deg, ${option.swatch} 55%, ${option.accentSwatch} 55%)`,
                  }}
                />
                <span>{t.themes[option.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Language Selector */}
      <div className="flex items-center gap-2.5">
        <span className="tracking-[0.12em] text-[var(--text-secondary)] uppercase whitespace-nowrap shrink-0">
          {t.languageLabel}:
        </span>
        <div
          role="group"
          aria-label={t.languageLabel}
          className="inline-flex border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                aria-pressed={active}
                title={opt.nativeName}
                onClick={() => onChangeLanguage(opt.code)}
                className={`px-2.5 py-1.5 font-medium tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
