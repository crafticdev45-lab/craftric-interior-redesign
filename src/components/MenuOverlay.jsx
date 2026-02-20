import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function MenuOverlay({ isOpen, onClose, productLinks }) {
  const [productsOpen, setProductsOpen] = useState(false)

  return (
    <div
      className={`menu-overlay ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <nav className="menu-panel" onClick={(e) => e.stopPropagation()}>
        <Link to="/" className="menu-link" onClick={onClose}>Home</Link>
        <div className="menu-parent">
          <button
            type="button"
            className="menu-link menu-parent-trigger"
            onClick={() => setProductsOpen((o) => !o)}
            aria-expanded={productsOpen}
            aria-controls="menu-products-list"
          >
            Our Products
            <span className="menu-arrow" aria-hidden>▶</span>
          </button>
          <div id="menu-products-list" className="menu-sublinks-wrap" data-open={productsOpen}>
            <div className="menu-sublinks">
              {productLinks.map(({ to, label }) => (
                <Link key={to} to={to} className="menu-sublink" onClick={onClose}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
        <Link to="/#about" className="menu-link" onClick={onClose}>About Us</Link>
        <Link to="/#contact" className="menu-link" onClick={onClose}>Contact</Link>
        <a
          href="https://wa.me/919566555095"
          target="_blank"
          rel="noopener noreferrer"
          className="menu-cta"
          onClick={onClose}
        >
          Say Hello
        </a>
      </nav>
    </div>
  )
}
