import ProductPageTemplate from './ProductPageTemplate'

const CATEGORIES = [
  { title: '1. Balcony Railings', description: 'Our Balcony Railings are available with us in various designs and colors, so as to fulfill the various requirements of the clients. Manufactured from supreme quality stainless steel, mild steel, brass and cast iron, these Balcony Railings are highly durable in nature. Further, these Balcony Railings can also be customized to meet the individual requirements of the clients.(Salient Features: High strength, Smooth finish, Corrosion resistance)' },
  { title: '2. Designer Gates', description: 'Our Company is known as one of the prominent producers and offers of Designer Gates. The Designer Gates and Window Grills offered by us are made as per the various specifications given by the clients. Backed by a team of experienced experts, we are able to meet the diverse requirements of the customers on a set time. Fabricated using high quality steel, these Designer Gates are highly durable in nature. Apart from this, customers can avail these products from us at most cost-effective rates.' },
  { title: '3. Grills', description: 'Our range of Grills are made from high quality raw material, sourced from the reliable vendors of the industry. Available with us in various designs, shapes and dimensions, the Grills fabricated by us can be customized to fulfill the exact needs of our customers. The products that we fabricate are durable, high strong and have long life.' },
  { title: '4. MS Staircase', description: 'We offer our customers an excellent quality range of MS Stairs. MS Stairs an indispensable equipment for the reasons for which it is needed are as follows: allowing access or egress to firefighters and casualties at height providing a high level water point for firefighting. Offering a working platform from which tasks such as ventilation or overhaul can be executed king ladder manufactures one of the most reliable and durable range of fire fighting ladders in the country.' },
  { title: '5. MS railing', description: 'MS Railings are made by us using finest grades of steel so as to ensure maximum sturdiness in their construction. Our MS Railings are available at most competitive price. We also incorporate intricate designs in our railings so that they are able to enhance the aesthetic beauty of the place where these are installed. Available in various designs and sizes, our range has gained immense popularity in the market.' },
]

export default function Fabrication() {
  return (
    <ProductPageTemplate
      title="Products"
      subtitle="Fabrication — Staircase · Balcony · Gate Railings"
      description="At Craftric, We are highly coveted in the process of manufacturing and trading of a wide and sophisticated range of designer Mild Steel Railing. The offered railing has been designed for giving a safety feature to staircases or balconies. Customers can avail this railing from us in various designs and sizes. We also fabricate this steel railing using best quality rust proof metal grade for ensuring its durability."
      breadcrumbLabel="Fabrication"
      categories={CATEGORIES}
    />
  )
}
