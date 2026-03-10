
import { Coffee, Cookie } from 'lucide-react';
import { getProducts } from '@/lib/db';
import { SiteHeader } from '@/components/site-header';
import { HeroBanners } from '@/components/hero-banners';
import { ProductSection } from '@/components/product-section';
import { AboutSection } from '@/components/about-section';
import { SiteFooter } from '@/components/site-footer';

export default async function Home() {
  const { coffeeProducts, snackProducts } = await getProducts();
  return (
    <div className="flex min-h-screen flex-col bg-muted/20 dark:bg-background">
      <SiteHeader />
      <main>
        <HeroBanners />
        <div id="menu">
            <ProductSection title="Our Coffees" icon={<Coffee className="h-10 w-10 text-primary/80"/>} products={coffeeProducts} />
            <ProductSection title="Freshly Baked" icon={<Cookie className="h-10 w-10 text-primary/80"/>} products={snackProducts} />
        </div>
        <AboutSection />
      </main>
      <SiteFooter />
    </div>
  );
}
