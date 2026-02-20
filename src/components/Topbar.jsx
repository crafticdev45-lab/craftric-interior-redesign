import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const SCROLL_THRESHOLD = 24

export default function Topbar({ menuOpen, onMenuToggle }) {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const isHome = pathname === '/'
  const showSolid = !isHome || scrolled

  useEffect(() => {
    if (!isHome) return
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  return (
    <header className={`topbar ${showSolid ? 'topbar--scrolled' : ''}`}>
      <div className="container topbar-inner">
        <Link to="/" className="topbar-brand">
          <img src={`${import.meta.env.BASE_URL}Logo.png`} alt="Craftric Interior Solutions" className="topbar-logo-img" />
          <span className="topbar-title">Craftric Interior Solutions</span>
        </Link>
        <div className="topbar-actions">
          <a
            href="https://wa.me/919566555095"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-cta topbar-cta--say-hello"
          >
            Say Hello
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={onMenuToggle}
          >
            <span className="menu-btn-line" />
            <span className="menu-btn-line" />
            <span className="menu-btn-line" />
          </button>
        </div>
      </div>
    </header>
  )
}
