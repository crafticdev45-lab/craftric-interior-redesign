import { Link } from 'react-router-dom'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-tagline">We transform your vision into the right products for your space.</p>
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/#products">Our Products</Link>
          <Link to="/#about">About Us</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
        <div className="footer-contact">
          <a href="tel:+919566555095">+91 9566555095</a>
          <a href="mailto:info@craftricinterior.in">info@craftricinterior.in</a>
        </div>
        <p className="footer-addr">Bangalore, India · Wellington Street, Richmond Town</p>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>© Craftric Interior Solutions. All rights reserved. @2026</p>
        </div>
      </div>
      <button type="button" className="scroll-top" aria-label="Scroll to top" onClick={scrollToTop}>
        ↑
      </button>
    </footer>
  )
}
