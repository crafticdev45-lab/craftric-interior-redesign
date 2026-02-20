import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: 'HAFELE Appliances', description: 'Premium kitchen appliances from HAFELE — hobs, ovens, chimneys, and built-in solutions.' },
  { title: 'Built-in Solutions', description: 'Built-in hobs, ovens, and dishwashers for a seamless kitchen look.' },
  { title: 'Chimneys & Ventilation', description: 'Chimneys and ventilation systems for a clean cooking environment.' },
]

export default function KitchenAppliances() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Kitchen Appliances — HAFELE"
      breadcrumbLabel="Kitchen Appliances"
      categories={CATEGORIES}
    />
  )
}
