import React, { useState, useEffect, useCallback } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { href: '#home',     label: 'Home' },
  { href: '#about',    label: 'About' },
  { href: '#skills',   label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#resume',   label: 'Resume' },
  { href: '#contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = NAV_LINKS.map(l => document.querySelector(l.href)).filter(Boolean)
      const current  = sections.findLast(s => s.getBoundingClientRect().top <= 100)
      if (current) setActive('#' + current.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = useCallback((href) => {
    setOpen(false)
    setActive(href)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner container">
        <a href="#home" className="nav-logo" onClick={() => handleLink('#home')}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-name">Vijeth</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        <ul className={`nav-links${open ? ' open' : ''}`}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`nav-link${active === href ? ' active' : ''}`}
                onClick={() => handleLink(href)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              download
              className="nav-cta"
              onClick={() => setOpen(false)}
            >
              Download CV
            </a>
          </li>
        </ul>

        <button
          className={`hamburger${open ? ' open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {open && <div className="nav-overlay" onClick={() => setOpen(false)} />}
    </nav>
  )
}
