import { useLanguage } from '../contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-bg px-6 py-8 text-center">
      <p className="font-serif-jp text-sm text-sakura-500">桜</p>
      <p className="mt-2 text-xs text-text-muted">{t.footer.note}</p>
      <p className="mt-1 text-xs text-text-muted">
        © {year} Kevin Kai. {t.footer.rights}
      </p>
    </footer>
  )
}
