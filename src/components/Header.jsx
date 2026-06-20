import { Sun, Moon, Languages } from 'lucide-react'
import { LogoMark, SignalLine } from '../illustrations.jsx'

export default function Header({ t, lang, theme, live, onToggleTheme, onToggleLang }) {
  const isDark = theme === 'dark'
  return (
    <header className="header">
      <div className="container header-row">
        <a className="brand" href="#main" aria-label={t.brand.name}>
          <LogoMark size={30} />
          <span>
            <span className="brand-name">
              Netra<b>Ops</b>
            </span>
            <span className="brand-tag" style={{ display: 'block' }}>
              {t.brand.tagline}
            </span>
          </span>
        </a>

        <div className="signal-wrap" aria-hidden="true">
          <SignalLine height={44} />
        </div>

        <div className="header-actions">
          <span className={`live ${live ? '' : 'is-paused'}`}>
            <span className="live-dot" />
            {live ? t.header.live : t.header.paused}
          </span>

          <button
            className="icon-btn lang-btn"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? t.header.toEnglish : t.header.toArabic}
          >
            <Languages size={16} strokeWidth={1.8} aria-hidden="true" />
            {lang === 'ar' ? 'EN' : 'ع'}
          </button>

          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? t.header.toLight : t.header.toDark}
          >
            {isDark ? (
              <Sun size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
