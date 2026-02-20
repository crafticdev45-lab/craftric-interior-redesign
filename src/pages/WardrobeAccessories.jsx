import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: 'ARISTO Wardrobe Systems', description: 'Premium wardrobe fittings and sliding systems from ARISTO.' },
  { title: 'SPITZE Wardrobe', description: 'Drawer systems, pull-outs, and organisers for wardrobes.' },
  { title: 'Hanging & Storage', description: 'Hanging solutions, shoe racks, and storage accessories.' },
]

export default function WardrobeAccessories() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Wardrobe Accessories — ARISTO · SPITZE"
      breadcrumbLabel="Wardrobe Accessories"
      categories={CATEGORIES}
    />
  )
}
