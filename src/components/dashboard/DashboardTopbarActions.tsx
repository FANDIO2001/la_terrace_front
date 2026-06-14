import { useEffect, useRef, useState } from 'react'
import type { AuthUser } from '../../lib/auth-storage'
import { IconBell, IconGlobe, IconMessage } from './DashboardIcons'
import './DashboardTopbarActions.css'

type Language = 'fr' | 'en'

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
]

interface DashboardTopbarActionsProps {
  user: AuthUser
  onProfileClick: () => void
  notificationCount?: number
  messageCount?: number
}

export function DashboardTopbarActions({
  user,
  onProfileClick,
  notificationCount = 2,
  messageCount = 1,
}: DashboardTopbarActionsProps) {
  const [langOpen, setLangOpen] = useState(false)
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('laterasse_lang')
    return stored === 'en' ? 'en' : 'fr'
  })
  const langRef = useRef<HTMLDivElement>(null)

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0]

  useEffect(() => {
    if (!langOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [langOpen])

  const selectLanguage = (code: Language) => {
    setLanguage(code)
    localStorage.setItem('laterasse_lang', code)
    setLangOpen(false)
  }

  return (
    <div className="dash-topbar-actions">
      <button
        type="button"
        className="dash-topbar-actions__btn"
        aria-label="Notifications"
        title="Notifications"
      >
        <IconBell />
        {notificationCount > 0 && (
          <span className="dash-topbar-actions__badge">{notificationCount > 9 ? '9+' : notificationCount}</span>
        )}
      </button>

      <button
        type="button"
        className="dash-topbar-actions__btn"
        aria-label="Messages"
        title="Messages"
      >
        <IconMessage />
        {messageCount > 0 && (
          <span className="dash-topbar-actions__badge">{messageCount > 9 ? '9+' : messageCount}</span>
        )}
      </button>

      <div className="dash-topbar-actions__lang" ref={langRef}>
        <button
          type="button"
          className={`dash-topbar-actions__btn dash-topbar-actions__btn--lang ${langOpen ? 'dash-topbar-actions__btn--active' : ''}`}
          onClick={() => setLangOpen((open) => !open)}
          aria-expanded={langOpen}
          aria-haspopup="listbox"
          aria-label="Choisir la langue"
          title="Langue"
        >
          <IconGlobe />
          <span className="dash-topbar-actions__lang-code">{currentLang.code.toUpperCase()}</span>
        </button>

        {langOpen && (
          <ul className="dash-topbar-actions__lang-menu" role="listbox" aria-label="Langues disponibles">
            {LANGUAGES.map((lang) => (
              <li key={lang.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={language === lang.code}
                  className={`dash-topbar-actions__lang-item ${language === lang.code ? 'dash-topbar-actions__lang-item--active' : ''}`}
                  onClick={() => selectLanguage(lang.code)}
                >
                  <span className="dash-topbar-actions__lang-flag" aria-hidden="true">{lang.flag}</span>
                  <span>{lang.label}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <span className="dash-topbar-actions__divider" aria-hidden="true" />

      <button
        type="button"
        className="dash-topbar-actions__avatar"
        onClick={onProfileClick}
        aria-label="Mon profil"
        title="Mon profil"
      >
        {user.name.charAt(0).toUpperCase()}
      </button>
    </div>
  )
}
