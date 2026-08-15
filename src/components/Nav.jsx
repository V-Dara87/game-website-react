import { useState } from 'react'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#download', label: 'Download' },
  { href: '#contact', label: 'Contact' },
]

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-green-950 shadow relative">
      <div className="text-3xl font-bold text-yellow-500">Project Antho</div>

      <button
        id="menu-btn"
        className="md:hidden text-yellow-500 hover:text-yellow-600 text-3xl leading-none"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        &#9776;
      </button>

      <ul className="hidden md:flex gap-6">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-yellow-500 hover:text-yellow-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-0 absolute top-full left-0 w-full bg-green-950 shadow-lg z-50 border-t border-yellow-500/30">
          {NAV_LINKS.map((link, index) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`mobile-link block px-6 py-4 text-yellow-500 hover:bg-green-900 hover:text-yellow-600 transition-colors duration-200 ${
                  index !== NAV_LINKS.length - 1
                    ? 'border-b border-yellow-500/20'
                    : ''
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Nav