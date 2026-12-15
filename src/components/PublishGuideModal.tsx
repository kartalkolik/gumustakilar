import {Check, Copy, Download, ExternalLink, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {TRANSLATIONS} from '../i18n/translations';
import {LanguageCode} from '../types/jewelry';

interface PublishGuideModalProps {
  isOpen: boolean;
  language: LanguageCode;
  onClose: () => void;
}

const GITHUB_A_RECORDS = [
  '185.199.108.153',
  '185.199.109.153',
  '185.199.110.153',
  '185.199.111.153',
];

export function PublishGuideModal({
  isOpen,
  language,
  onClose,
}: PublishGuideModalProps) {
  const [githubUser, setGithubUser] = useState('kullanici-adiniz');
  const [repoName, setRepoName] = useState('gumustakilar');
  const [domainType, setDomainType] = useState<'ascii' | 'idn'>('ascii');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = TRANSLATIONS[language].publish;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanUser = githubUser.trim() || 'kullanici-adiniz';
  const cleanRepo = repoName.trim() || 'gumustakilar';
  const cnameValue =
    domainType === 'ascii' ? 'gumustakilar.com' : 'xn--gmstakilar-feb22c.com';
  const displayDomain =
    domainType === 'ascii' ? 'gumustakilar.com' : 'gümüstakilar.com';

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const downloadCnameFile = () => {
    const blob = new Blob([`${cnameValue}\n`], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CNAME';
    link.click();
    URL.revokeObjectURL(url);
  };

  const gitCommands = `git init
git add .
git commit -m "Gümüş Takılar storefront"
git branch -M main
git remote add origin https://github.com/${cleanUser}/${cleanRepo}.git
git push -u origin main`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.ariaLabel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <p className="text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
              {t.kicker}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[var(--text-primary)]">
              {t.title(displayDomain)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="flex h-10 w-10 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-surface)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-8 text-sm">
          {/* Configuration inputs */}
          <div className="grid grid-cols-1 gap-4 bg-[var(--bg-surface)] p-5 md:grid-cols-3">
            <div>
              <label className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                {t.githubUserLabel}
              </label>
              <input
                type="text"
                value={githubUser}
                onChange={(e) => setGithubUser(e.target.value)}
                className="mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                {t.repoNameLabel}
              </label>
              <input
                type="text"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                className="mt-1.5 w-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
              />
            </div>
            <div>
              <span className="block text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                {t.domainFormatLabel}
              </span>
              <div className="mt-1.5 grid grid-cols-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <button
                  type="button"
                  onClick={() => setDomainType('ascii')}
                  className={`py-2 text-xs font-medium cursor-pointer ${
                    domainType === 'ascii'
                      ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  gumustakilar
                </button>
                <button
                  type="button"
                  onClick={() => setDomainType('idn')}
                  className={`py-2 text-xs font-medium cursor-pointer ${
                    domainType === 'idn'
                      ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  gümüstakilar (ü)
                </button>
              </div>
            </div>
          </div>

          {/* Step 1 */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl text-[var(--text-primary)]">{t.step1Title}</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">{t.step1Body}</p>
            <div className="relative border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4 text-xs text-[var(--text-code)]">
              <pre className="overflow-x-auto font-mono leading-relaxed">{gitCommands}</pre>
              <button
                type="button"
                onClick={() => copyText('git', gitCommands)}
                className="mt-3 inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 text-[11px] uppercase tracking-wider hover:bg-white/10 cursor-pointer"
              >
                {copiedId === 'git' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedId === 'git' ? t.copied : t.copyCommands}
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl text-[var(--text-primary)]">{t.step2Title}</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {t.step2BodyBefore}
              <code className="font-medium text-[var(--text-primary)]">{cnameValue}</code>
              {t.step2BodyMiddle}
              <strong className="text-[var(--text-primary)]">Enforce HTTPS</strong>
              {t.step2BodyAfter}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={downloadCnameFile}
                className="inline-flex items-center gap-2 border border-[var(--text-primary)] px-4 py-2 text-xs font-medium tracking-wider text-[var(--text-primary)] uppercase hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {t.downloadCname} ({cnameValue})
              </button>
              <a
                href="https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]"
              >
                {t.githubDocsLink}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Step 3 */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl text-[var(--text-primary)]">{t.step3Title}</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">{t.step3Body}</p>

            <div className="overflow-x-auto border border-[var(--border-subtle)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] uppercase">
                  <tr>
                    <th className="px-4 py-3 font-medium">{t.tableType}</th>
                    <th className="px-4 py-3 font-medium">{t.tableHost}</th>
                    <th className="px-4 py-3 font-medium">{t.tableValue}</th>
                    <th className="px-4 py-3 text-right font-medium">{t.tableCopy}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-elevated)] tabular-nums">
                  {GITHUB_A_RECORDS.map((ip) => (
                    <tr key={ip}>
                      <td className="px-4 py-2.5 font-medium text-[var(--text-primary)]">A</td>
                      <td className="px-4 py-2.5 text-[var(--text-primary)]">@</td>
                      <td className="px-4 py-2.5 font-mono text-[var(--text-primary)]">{ip}</td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => copyText(ip, ip)}
                          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          {copiedId === ip ? t.copied : t.copy}
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="px-4 py-2.5 font-medium text-[var(--text-primary)]">CNAME</td>
                    <td className="px-4 py-2.5 text-[var(--text-primary)]">www</td>
                    <td className="px-4 py-2.5 font-mono text-[var(--text-primary)]">
                      {cleanUser}.github.io
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => copyText('cname', `${cleanUser}.github.io`)}
                        className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        {copiedId === 'cname' ? t.copied : t.copy}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {domainType === 'idn' && (
              <p className="text-xs text-[var(--text-secondary)]">{t.idnNote}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
