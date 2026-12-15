import heroEditorialImg from '../assets/images/hero_osh_editorial_1797362721455.jpg';
import {TRANSLATIONS} from '../i18n/translations';
import {LanguageCode, ThemeId} from '../types/jewelry';
import {ThemeLanguageControls} from './ThemeLanguageControls';

interface HeroProps {
  theme: ThemeId;
  language: LanguageCode;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onExploreCatalog: () => void;
}

export function Hero({
  theme,
  language,
  onChangeTheme,
  onChangeLanguage,
  onExploreCatalog,
}: HeroProps) {
  const t = TRANSLATIONS[language].hero;

  return (
    <section
      id="top"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] transition-colors duration-200"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
        <div className="flex flex-col justify-between px-6 py-12 md:px-12 lg:col-span-5 lg:py-16">
          <div className="space-y-6">
            <p className="text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase">
              {t.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.3vw,4rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[var(--text-primary)] [text-wrap:balance]">
              {t.headline}
            </h1>
            <p className="max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {t.body}
            </p>
          </div>

          <div className="mt-10 space-y-6 border-t border-[var(--border-subtle)] pt-6">
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="bg-[var(--accent-bg)] px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--accent-fg)] uppercase transition-colors duration-200 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.ctaPrimary}
              </button>
              <a
                href="#atolye"
                className="border-b border-[var(--border-strong)] pb-1 text-xs font-medium tracking-[0.1em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                {t.ctaSecondary}
              </a>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <ThemeLanguageControls
                theme={theme}
                language={language}
                onChangeTheme={onChangeTheme}
                onChangeLanguage={onChangeLanguage}
              />
            </div>
          </div>
        </div>

        <div className="relative min-h-[340px] bg-[var(--bg-surface)] lg:col-span-7 lg:min-h-[600px]">
          <img
            src={heroEditorialImg}
            alt={t.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
          />
        </div>
      </div>
    </section>
  );
}
