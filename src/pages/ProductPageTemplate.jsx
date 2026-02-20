import { Link } from 'react-router-dom'
import { StaggerGroup, StaggerItem, ScrollReveal } from '../components/ScrollReveal'

const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.391835379!2d77.6125!3d12.9719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE5LjAiTiA3N8KwMzYnNDUuMCJF!5e0!3m2!1sen!2sin!4v1'

export default function ProductPageTemplate({ title, subtitle, breadcrumbLabel, categories }) {
  return (
    <main className="product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep">/</span>
          <span>{breadcrumbLabel}</span>
        </nav>

        <ScrollReveal>
          <h1 className="product-page-title">{title}</h1>
          <p className="product-page-subtitle">{subtitle}</p>
        </ScrollReveal>

        <StaggerGroup className="product-categories" staggerChildren={0.05}>
          {categories.map((cat, i) => (
            <StaggerItem key={i}>
              <section className="product-category">
                <h2>{cat.title}</h2>
                <p>{cat.description}</p>
              </section>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <ScrollReveal>
          <p className="product-intro">
            We are elated to introduce ourselves as your go-to supplier for all your interior needs. Our supply range includes Builder-interior hardware, Façade Solutions, Shower Enclosures, Balustrade- Railing System, Kitchen Wardrobe Fitting & Accessories, Bathroom Wall fitting, Door Controls, and Architectural Fitting.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="product-page-hours">
            <strong>Business Hours</strong><br />
            Monday – Saturday: 10:00 AM – 7:00 PM<br />
            Sunday: Closed
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="product-page-contact">
            <h3>Contact Us</h3>
            <p>18/1, 2nd Floor, Wellington Street, Richmond Town, Bangalore-25</p>
            <p><a href="tel:+919566555095">+91 9566555095</a> / <a href="tel:+919380133658">9380133658</a> · <a href="tel:08041225945">080 41225945</a></p>
            <p><a href="mailto:info@craftricinterior.in">info@craftricinterior.in</a> · <a href="mailto:director@craftricinterior.in">director@craftricinterior.in</a></p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="product-page-map">
            <iframe src={MAP_EMBED} width="100%" height="280" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Craftric Interior Solutions location" />
          </div>
        </ScrollReveal>
      </div>
    </main>
  )
}
