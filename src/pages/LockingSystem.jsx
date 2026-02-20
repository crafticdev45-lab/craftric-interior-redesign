import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: 'YALE Locking Systems', description: 'Door locks, digital locks, and access control from YALE.' },
  { title: 'Hardware & Handles', description: 'Door handles, hinges, and architectural hardware.' },
]

export default function LockingSystem() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Locking & Hardware — YALE"
      breadcrumbLabel="Locking & Hardware"
      categories={CATEGORIES}
    />
  )
}
