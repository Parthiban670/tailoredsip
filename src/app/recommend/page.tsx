import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { getProducts } from '@/lib/db';
import { DrinkRecommender } from '@/components/drink-recommender';
import { Bot } from 'lucide-react';

export default async function RecommendPage() {
  const { coffeeProducts } = await getProducts();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <header className="mb-8 text-center">
            <div className="flex justify-center items-center gap-4 mb-4">
                <Bot className="h-12 w-12 text-primary" />
                <h1 className="text-4xl font-headline font-bold text-primary md:text-5xl">
                    Find Your Perfect Drink
                </h1>
            </div>
          <p className="mt-2 text-lg text-muted-foreground">
            Answer a few questions and our AI barista will find the perfect match for you from our menu.
          </p>
        </header>
        <DrinkRecommender coffeeProducts={coffeeProducts} />
      </main>
      <SiteFooter />
    </div>
  );
}
