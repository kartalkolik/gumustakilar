import atelierImg from '../assets/images/atelier_craftsmanship_1797362725083.jpg';
import {TRANSLATIONS} from '../i18n/translations';
import {LanguageCode} from '../types/jewelry';

interface AtelierSectionProps {
  language: LanguageCode;
}

export function AtelierSection({language}: AtelierSectionProps) {
  const t = TRANSLATIONS[language].atelier;

  return (
    <section
      id="atolye"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 transition-colors duration-200"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
        <div className="relative min-h-[320px] bg-[var(--bg-surface)] lg:col-span-6 lg:min-h-[500px]">
          <img
            src={atelierImg}
            alt={t.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover lg:absolute lg:inset-0"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-14 md:px-14 lg:col-span-6 lg:py-20">
          <p className="text-xs tracking-[0.18em] text-[var(--text-secondary)] uppercase">
            {t.kicker}
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-[var(--text-primary)] md:text-4xl [text-wrap:balance]">
            {t.heading}
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {t.body}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-3">
            {t.pillars.map((pillar) => (
              <div key={pillar.title}>
                <dt className="text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                  {pillar.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {pillar.desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
