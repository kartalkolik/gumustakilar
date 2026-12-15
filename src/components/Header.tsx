import {TRANSLATIONS} from '../i18n/translations';
import {CategoryId, LanguageCode} from '../types/jewelry';

interface HeaderProps {
  cartCount: number;
  language: LanguageCode;
  onOpenCart: () => void;
  onSelectCategory: (category: CategoryId) => void;
}

export function Header({
  cartCount,
  language,
  onOpenCart,
  onSelectCategory,
}: HeaderProps) {
  const t = TRANSLATIONS[language];

  const handleNavClick = (category: CategoryId) => {
    onSelectCategory(category);
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 md:px-12">
        <a
          href="#top"
          className="font-serif text-xl font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)]"
        >
          {t.brandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[var(--text-secondary)]"
        >
          <button
            type="button"
            onClick={() => handleNavClick('all')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {t.nav.collections}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('earrings')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {t.nav.earrings}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('necklaces')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {t.nav.necklaces}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('rings')}
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            {t.nav.rings}
          </button>
          <a
            href="#atolye"
            className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.nav.atelier}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="border border-[var(--accent-bg)] bg-[var(--accent-bg)] px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-[var(--accent-fg)] uppercase transition-colors duration-200 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            {t.nav.cart} ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}
