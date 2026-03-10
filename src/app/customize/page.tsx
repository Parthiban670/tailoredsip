
import { DrinkCustomizer } from '@/components/drink-customizer';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { getIngredients } from '@/lib/db';
import { basePrice } from '@/lib/data';

export default async function CustomizePage() {
  const { milkOptions, flavorOptions, toppingOptions } = await getIngredients();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary md:text-5xl">
            Customize Your Drink
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Your Personalized Brew, Crafted by You
          </p>
        </header>
        <DrinkCustomizer
          basePrice={basePrice}
          milkOptions={milkOptions}
          flavorOptions={flavorOptions}
          toppingOptions={toppingOptions}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
