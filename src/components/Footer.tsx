import { useLanguage } from '../contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    // Extra bottom padding keeps the fixed music player off the text.
    <footer className="border-t border-border bg-bg px-5 pt-6 pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 text-xs text-text-muted sm:flex-row sm:justify-between sm:gap-6">
        <p>
          © {year} Kevin Kai. {t.footer.rights}
        </p>
        <p>
          <span className="mr-2 font-serif-jp text-sakura-600">桜</span>
          {t.footer.note}
        </p>
      </div>
    </footer>
  )
}
