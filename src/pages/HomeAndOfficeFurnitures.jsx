import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: 'Office Chairs', description: 'Ergonomic and executive chairs for home and office.' },
  { title: 'Sofas & Seating', description: 'Sofas, lounge seating, and occasional chairs.' },
  { title: 'Tables & Desks', description: 'Work desks, dining tables, and side tables.' },
]

export default function HomeAndOfficeFurnitures() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Home & Office Furniture"
      breadcrumbLabel="Home & Office Furniture"
      categories={CATEGORIES}
    />
  )
}
