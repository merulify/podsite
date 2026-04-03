const year = new Date().getFullYear()

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/episodes', label: 'Episodes' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner container">
        <span className="site-footer__brand">Signal &amp; Noise</span>
        <nav className="site-footer__nav" aria-label="Footer navigation">
          {footerLinks.map(({ href, label }) => (
            <a key={href} href={href} className="site-footer__link">
              {label}
            </a>
          ))}
        </nav>
        <span className="site-footer__copy">
          &copy; {year} Signal &amp; Noise. All rights reserved.
        </span>
      </div>
    </footer>
  )
}
