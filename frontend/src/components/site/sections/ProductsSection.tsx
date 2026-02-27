import { Section } from '../Section';
import { ProductCard } from '../ProductCard';
import { products } from '../../../content/products';

export function ProductsSection() {
  return (
    <Section id="products">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground">
          Our Premium Products
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our carefully curated selection of authentic spices and masalas, 
          each crafted to perfection for your culinary adventures.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </Section>
  );
}
