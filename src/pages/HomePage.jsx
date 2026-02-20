import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { StaggerGroup, StaggerItem, ScrollReveal } from '../components/ScrollReveal'
import StatCard from '../components/StatCard'
import { PRODUCTS } from '../data/products'

const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.391835379!2d77.6125!3d12.9719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE5LjAiTiA3N8KwMzYnNDUuMCJF!5e0!3m2!1sen!2sin!4v1'

export default function HomePage() {
  const location = useLocation()
  useEffect(() => {
    const hash = location.hash?.slice(1)
    if (hash) {
      const el = document.getElementById(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash])

  return (
    <>
      <section id="home" className="hero housemood-hero">
        <div className="hero-bg" style={{ '--hero-bg': "url('https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1920')" }} />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <StaggerGroup className="" staggerChildren={0.06} delayChildren={0.2}>
            <StaggerItem><p className="hero-eyebrow">We Supply Interiors</p></StaggerItem>
            <StaggerItem><p className="hero-since">Since 2020</p></StaggerItem>
            <StaggerItem>
              <div className="hero-tags">
                <span>Kitchen</span>
                <span>Wardrobe</span>
                <span>Fabrication</span>
              </div>
            </StaggerItem>
            <StaggerItem>
              <h1 className="hero-title-split">
                <span className="line">Your Space</span>
                <span className="line">Deserves the</span>
                <span className="line">Right Products</span>
              </h1>
            </StaggerItem>
            <StaggerItem><p className="hero-year">2025</p></StaggerItem>
            <StaggerItem>
              <p className="hero-intro">
                Whether it's your home, office, or a commercial project, we are dedicated to bringing the right hardware and fittings to your vision. Our numbers speak better than words:
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="stats-block">
        <div className="container">
          <StaggerGroup className="stats-grid" staggerChildren={0.08}>
            <StatCard value={20} suffix="+" title="Years of experience" description="Two decades in architectural supplies" />
            <StatCard value={2020} title="Year of establishment" description="Craftric founded to serve you" />
            <StatCard value={7} suffix="+" title="Product categories" description="From kitchen to fabrication" />
            <StatCard value={1} title="Go-to supplier" description="All under one roof in Bangalore" />
          </StaggerGroup>
          <ScrollReveal className="stats-cta">
            <Link to="/#contact" className="stats-cta-link">Want the right products?</Link>
            <span className="stats-cta-sub">Get in touch — we're here to help.</span>
          </ScrollReveal>
        </div>
      </section>

      <section id="products" className="section-projects">
        <div className="container">
          <ScrollReveal><p className="section-label">What we're proud of</p></ScrollReveal>
          <ScrollReveal><h2 className="section-title">Our Products:</h2></ScrollReveal>
          <StaggerGroup className="projects-grid" staggerChildren={0.06}>
            {PRODUCTS.map((p) => (
              <StaggerItem key={p.path}>
                <Link to={p.path} className="project-card">
                  <div className="project-card-image" style={{ '--proj-img': p.image }} />
                  <h3>{p.title}</h3>
                  <p className="project-meta">{p.meta}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section id="services" className="section-process">
        <div className="container">
          <ScrollReveal><p className="section-label">How we do it</p></ScrollReveal>
          <ScrollReveal><p className="process-intro">We bring the right products to your project with a simple, reliable approach.</p></ScrollReveal>
          <ScrollReveal><h2 className="section-title">The Process: <em>*</em></h2></ScrollReveal>
          <StaggerGroup className="process-steps" staggerChildren={0.1}>
            <StaggerItem>
              <div className="process-step">
                <span className="step-num">01.</span>
                <h4>Consultation</h4>
                <p>We understand your requirements, space, and budget so we can recommend the right products.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="process-step">
                <span className="step-num">02.</span>
                <h4>Product selection</h4>
                <p>Choose from our range of HAFELE, SPITZE, YALE, and more — kitchen, wardrobe, and hardware.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="process-step">
                <span className="step-num">03.</span>
                <h4>Order & delivery</h4>
                <p>We handle the details so you get the right fittings and support for your interior project.</p>
              </div>
            </StaggerItem>
          </StaggerGroup>
          <ScrollReveal><p className="process-note"><em>*</em> Depends on your project needs.</p></ScrollReveal>
        </div>
      </section>

      <div className="ticker-wrap">
        <div className="ticker">
          <span>Premium brands · HAFELE · YALE · SPITZE · ARISTO · EVERYDAY</span>
          <span>Premium brands · HAFELE · YALE · SPITZE · ARISTO · EVERYDAY</span>
        </div>
      </div>

      <section className="section-cta">
        <div className="container cta-inner">
          <ScrollReveal><h2 className="cta-title">Metamorphose</h2></ScrollReveal>
          <ScrollReveal><h2 className="cta-title">Your Interiors</h2></ScrollReveal>
          <ScrollReveal>
            <Link to="/#contact" className="btn-cta">Get in Touch</Link>
          </ScrollReveal>
        </div>
      </section>

      <section id="about" className="section-about">
        <div className="container">
          <ScrollReveal><p className="section-label">Who we are</p></ScrollReveal>
          <ScrollReveal><h2 className="section-title">About Craftric</h2></ScrollReveal>
          <div className="about-grid">
            <ScrollReveal className="about-text">
              <p>Your home reflects your persona and deserves nothing but the best. With this vision, Craftric was founded in 2020 to provide value to its customers.</p>
              <p>The founder has been at the forefront of commercial and residential architectural supplies for <strong>two decades</strong>. We are your go-to supplier for interior hardware, façade solutions, shower enclosures, balustrade & railing systems, kitchen & wardrobe fittings, bathroom wall fittings, door controls, and architectural fittings.</p>
            </ScrollReveal>
            <ScrollReveal className="about-image-wrap">
              <div className="about-img" style={{ '--about-bg': "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800')" }} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-faq">
        <div className="container">
          <ScrollReveal><p className="section-label">You might ask us</p></ScrollReveal>
          <ScrollReveal><h2 className="section-title">FAQ:</h2></ScrollReveal>
          <FAQList />
        </div>
      </section>

      <section id="contact" className="section-contact">
        <div className="container">
          <ScrollReveal><p className="section-label">Get in touch</p></ScrollReveal>
          <ScrollReveal><h2 className="section-title">Contact Us</h2></ScrollReveal>
          <div className="contact-grid">
            <ScrollReveal className="contact-info">
              <p className="contact-address">18/1, 2nd Floor, Wellington Street, Richmond Town, Bangalore-25</p>
              <p><a href="tel:+919566555095">+91 9566555095</a> / <a href="tel:+919380133658">9380133658</a></p>
              <p><a href="tel:08041225945">080 41225945</a></p>
              <p><a href="mailto:info@craftricinterior.in">info@craftricinterior.in</a></p>
              <p><a href="mailto:director@craftricinterior.in">director@craftricinterior.in</a></p>
              <div className="contact-hours">
                <strong>Business Hours</strong><br />
                Monday – Saturday: 10:00 AM – 7:00 PM<br />
                Sunday: Closed
              </div>
            </ScrollReveal>
            <ScrollReveal className="contact-map">
              <iframe src={MAP_EMBED} width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Craftric location" />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}

function FAQList() {
  const faqs = [
    {
      q: 'What products do you supply?',
      a: 'We supply kitchen accessories (EVERYDAY, SPITZE), kitchen appliances and sinks (HAFELE), wardrobe accessories (ARISTO, SPITZE), home & office furniture, locking systems (YALE), and fabrication for staircase, balcony, and gate railings.',
    },
    {
      q: 'Where are you located?',
      a: 'We are at 18/1, 2nd Floor, Wellington Street, Richmond Town, Bangalore-25. Business hours: Monday – Saturday 10:00 AM – 7:00 PM. You can call +91 9566555095 or email info@craftricinterior.in.',
    },
    {
      q: 'Can you help with custom fabrication?',
      a: 'Yes. We offer fabrication for staircase, balcony, and gate railings — including MS railings, designer gates, and grills. Get in touch with your requirements.',
    },
  ]

  return (
    <div className="faq-list">
      {faqs.map((item, i) => (
        <FAQItem key={i} question={item.q} answer={item.a} />
      ))}
    </div>
  )
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {question}
      </button>
      <div className="faq-a">
        <p>{answer}</p>
      </div>
    </div>
  )
}
