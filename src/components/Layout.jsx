import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Topbar from './Topbar'
import MenuOverlay from './MenuOverlay'
import Footer from './Footer'

const PRODUCT_LINKS = [
  { to: '/kitchen-accessories', label: 'Kitchen Accessories' },
  { to: '/kitchen-appliances', label: 'Kitchen Appliances' },
  { to: '/wardrobe-accessories', label: 'Wardrobe Accessories' },
  { to: '/kitchen-sink', label: 'Kitchen Sink & Faucets' },
  { to: '/home-office-furniture', label: 'Home & Office Furniture' },
  { to: '/locking-system', label: 'Locking & Hardware' },
  { to: '/fabrication', label: 'Fabrication' },
]

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <Topbar menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((o) => !o)} />
      <MenuOverlay
        isOpen={menuOpen}
        onClose={closeMenu}
        productLinks={PRODUCT_LINKS}
      />
      <main>{children}</main>
      <Footer />
    </>
  )
}
