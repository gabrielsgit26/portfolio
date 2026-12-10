import { useState } from 'react'
import { FaBars, FaXmark, FaArrowUpRightFromSquare } from 'react-icons/fa6'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'How I work', href: '#process' },
]

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Gabriel Rios, home">
          <span className="brand-mark">GR</span>
          <span className="brand-copy">
            <span className="brand-name">Gabriel Rios</span>
            <span className="brand-role">Full-stack developer</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <a className="nav-link" href={link.href} key={link.href}>{link.label}</a>
          ))}
        </nav>

        <a className="nav-cta nav-desktop-cta" href="mailto:apextechnicalconsulting@gmail.com">
          Get in touch <FaArrowUpRightFromSquare size={11} />
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="nav-cta" href="mailto:apextechnicalconsulting@gmail.com" onClick={closeMenu}>
            Get in touch <FaArrowUpRightFromSquare size={11} />
          </a>
        </nav>
      )}
    </header>
  )
}
