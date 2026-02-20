import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: 'Vertical Storage — SPITZE', description: 'Premium vertical storage solutions for your kitchen. Maximise space with pull-out units and organisers.' },
  { title: 'Corner Storage — SPITZE', description: 'Smart corner solutions to use every inch of your kitchen efficiently.' },
  { title: 'Drawer Pull Outs — SPITZE', description: 'Smooth, durable drawer systems for easy access and organisation.' },
  { title: 'Inserts — SPITZE', description: 'Drawer and cabinet inserts for cutlery, utensils, and storage.' },
  { title: 'Corner Storage — Everyday', description: 'Value-packed corner storage from the Everyday range.' },
  { title: 'Drawer Pull Outs — Everyday', description: 'Reliable drawer pull outs for everyday use.' },
  { title: 'Inserts — Everyday', description: 'Practical inserts for drawers and cabinets.' },
  { title: 'Mid Way Range — Everyday', description: 'Mid-height storage solutions for optimal accessibility.' },
  { title: 'Vertical Storage — Everyday', description: 'Vertical storage options from the Everyday range.' },
  { title: 'Portable Products — Everyday', description: 'Portable organisers and accessories for flexible kitchen storage.' },
  { title: 'GR-PR — Everyday', description: 'GR-PR range from Everyday for tailored storage solutions.' },
]

export default function KitchenAccessories() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Kitchen Accessories — EVERYDAY | SPITZE"
      breadcrumbLabel="Kitchen Accessories"
      categories={CATEGORIES}
    />
  )
}
