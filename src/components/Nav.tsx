import { useState } from 'react'

const links = [
  { label: 'Approach', href: '#approach' },
  { label: 'Work', href: '#work' },
  { label: 'Currently', href: '#now' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="max-w-[1120px] mx-auto px-8 py-[18px] flex items-baseline justify-between gap-6">
        <a href="#" className="font-sans font-bold text-sm tracking-[0.14em] uppercase text-ink">
          Bruno&nbsp;Tosi
        </a>

        <nav className="hidden md:flex items-center gap-[22px] font-mono text-xs tracking-[0.08em] uppercase">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-ink-soft hover:text-ink border-b border-transparent hover:border-hivis pb-[2px] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden text-ink-soft hover:text-ink transition-colors p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-paper-deep border-t border-rule px-8 py-4 flex flex-col gap-4 font-mono text-xs tracking-[0.08em] uppercase">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="text-ink-soft hover:text-ink py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
