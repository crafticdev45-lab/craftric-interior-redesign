import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: 'Kitchen Sinks — HAFELE', description: 'Stainless steel and granite sinks in various sizes and styles.' },
  { title: 'Faucets & Mixers', description: 'Kitchen faucets, pull-out mixers, and water filters.' },
]

export default function KitchenSink() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Kitchen Sink & Faucets — HAFELE"
      breadcrumbLabel="Kitchen Sink & Faucets"
      categories={CATEGORIES}
    />
  )
}
