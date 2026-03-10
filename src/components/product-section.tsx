import type { Product } from '@/lib/data';
import { ProductCard } from './product-card';

export function ProductSection({ title, icon, products }: { title: string; icon: React.ReactNode; products: Product[] }) {
  return (
    <section className="py-12">
      <div className="container mx-auto">
        <div className="mb-8 flex items-center gap-4">
            {icon}
            <h2 className="text-3xl font-headline font-bold text-primary">{title}</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
