'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/episodes', label: 'Episodes' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
]

export default function SiteHeader() {
  const [navOpen, setNavOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link href="/" className="site-header__logo">
          Signal &amp; Noise
        </Link>

        <button
          className="site-nav-toggle"
          aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={() => setNavOpen((o) => !o)}
        >
          <span aria-hidden="true">{navOpen ? '✕' : '☰'}</span>
        </button>

        <nav
          id="site-nav"
          className={`site-nav${navOpen ? ' site-nav--open' : ''}`}
          aria-label="Main navigation"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="site-nav__link"
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setNavOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
