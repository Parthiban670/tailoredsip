
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  BrainCircuit, Cherry, Coffee, Loader2, Milk, Percent, Save, Sparkles, Star, ShoppingCart
} from 'lucide-react';
import { suggestFlavors } from '@/ai/flows/suggest-flavors';
import type { DrinkConfiguration, CustomDrink, Ingredient } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { AnimatedCup } from './animated-cup';
import { IngredientGroup } from './ingredient-group';
import { useCart } from '@/context/cart-context';

const LOCAL_STORAGE_KEY = 'tailoredsip-favorite';

interface DrinkCustomizerProps {
  basePrice: number;
  milkOptions: Ingredient[];
  flavorOptions: Ingredient[];
  toppingOptions: Ingredient[];
}

export function DrinkCustomizer({ basePrice, milkOptions, flavorOptions, toppingOptions }: DrinkCustomizerProps) {
  const availableMilks = useMemo(() => milkOptions.filter(o => o.inStock), [milkOptions]);

  const initialConfig: DrinkConfiguration = {
    milk: availableMilks[0]?.name || '',
    flavors: [],
    sweetness: 50,
    toppings: [],
  };

  const [config, setConfig] = useState<DrinkConfiguration>(initialConfig);
  const [totalPrice, setTotalPrice] = useState(basePrice);
  const [suggestedFlavors, setSuggestedFlavors] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const { toast } = useToast();
  const { addToCart } = useCart();
  
  const availableFlavors = useMemo(() => flavorOptions.filter(o => o.inStock), [flavorOptions]);
  const availableToppings = useMemo(() => toppingOptions.filter(o => o.inStock), [toppingOptions]);


  useEffect(() => {
    const savedConfig = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedConfig) {
      try {
        const parsedConfig: DrinkConfiguration = JSON.parse(savedConfig);

        const validatedConfig: DrinkConfiguration = {
          ...parsedConfig,
          milk: milkOptions.some(m => m.name === parsedConfig.milk && m.inStock) ? parsedConfig.milk : initialConfig.milk,
          flavors: parsedConfig.flavors.filter(f => flavorOptions.some(fo => fo.name === f && fo.inStock)),
          toppings: parsedConfig.toppings.filter(t => toppingOptions.some(to => to.name === t && to.inStock)),
        };

        setConfig(validatedConfig);
        toast({ title: 'Welcome back!', description: 'Your favorite drink has been loaded.' });
      } catch (error) {
        console.error('Failed to parse saved configuration:', error);
      }
    }
  // We only want to run this on initial load, dependencies will cause re-validation which is not desired here.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let newTotal = basePrice;
    const milk = milkOptions.find((m) => m.name === config.milk);
    if (milk) newTotal += milk.price;
    config.flavors.forEach((flavorName) => {
      const flavor = flavorOptions.find((f) => f.name === flavorName);
      if (flavor) newTotal += flavor.price;
    });
    config.toppings.forEach((toppingName) => {
      const topping = toppingOptions.find((t) => t.name === toppingName);
      if (topping) newTotal += topping.price;
    });
    setTotalPrice(newTotal);
  }, [config, basePrice, milkOptions, flavorOptions, toppingOptions]);
  
  const handleFlavorChange = (flavorName: string, checked: boolean) => {
    setConfig((prev) => ({
      ...prev,
      flavors: checked
        ? [...prev.flavors, flavorName]
        : prev.flavors.filter((f) => f !== flavorName),
    }));
  };

  const handleToppingChange = (toppingName: string, checked: boolean) => {
    setConfig((prev) => ({
      ...prev,
      toppings: checked
        ? [...prev.toppings, toppingName]
        : prev.toppings.filter((t) => t !== toppingName),
    }));
  };
  
  const handleSave = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
    toast({ title: 'Favorite Saved!', description: 'Your current drink configuration is saved for next time.' });
  };
  
  const handleLoad = () => {
    const savedConfig = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
      toast({ title: 'Favorite Loaded!', description: 'Your saved drink configuration has been loaded.' });
    } else {
      toast({ title: 'No Saved Favorite', description: 'You don\'t have a saved drink yet.', variant: 'destructive' });
    }
  };

  const handleGetSuggestions = async () => {
    if (config.flavors.length === 0) {
      toast({ title: 'Select a Flavor!', description: 'Please select at least one flavor to get suggestions.', variant: 'destructive' });
      return;
    }
    setIsLoadingSuggestions(true);
    setSuggestedFlavors([]);
    try {
      const result = await suggestFlavors({ selectedIngredients: config.flavors });
      setSuggestedFlavors(result.suggestedFlavors.filter(f => !config.flavors.includes(f)));
    } catch (error) {
      console.error('Error getting flavor suggestions:', error);
      toast({ title: 'Suggestion Error', description: 'Could not fetch flavor suggestions at this time.', variant: 'destructive' });
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  const handleAddToCart = () => {
    const customDrink: Omit<CustomDrink, 'quantity'> = {
        id: `custom-${Date.now()}`,
        name: 'Custom Drink',
        price: totalPrice,
        configuration: config,
        image: 'https://placehold.co/600x400.png',
        imageHint: 'custom coffee'
    };
    addToCart(customDrink);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <IngredientGroup title="Milk Choice" icon={<Milk />}>
            {availableMilks.length > 0 ? (
              <RadioGroup value={config.milk} onValueChange={(value) => setConfig({ ...config, milk: value })}>
                {availableMilks.map((milk) => (
                  <div key={milk.name} className="flex items-center justify-between">
                    <Label htmlFor={milk.name} className="flex items-center gap-2 cursor-pointer text-base">
                      <RadioGroupItem value={milk.name} id={milk.name} />
                      {milk.name}
                    </Label>
                    <span className="text-sm text-muted-foreground">+${milk.price.toFixed(2)}</span>
                  </div>
                ))}
              </RadioGroup>
            ) : <p className="text-muted-foreground">No milk options available.</p>}
          </IngredientGroup>

          <IngredientGroup title="Sweetness" icon={<Percent />}>
            <div className="flex items-center gap-4">
              <Slider
                value={[config.sweetness]}
                onValueChange={([value]) => setConfig({ ...config, sweetness: value })}
                max={100}
                step={25}
              />
              <span className="w-12 text-right font-semibold">{config.sweetness}%</span>
            </div>
          </IngredientGroup>
        </div>
        
        <IngredientGroup title="Flavor Shots" icon={<Sparkles />}>
            {availableFlavors.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {availableFlavors.map((flavor) => (
                  <div key={flavor.name} className="flex items-center justify-between">
                    <Label htmlFor={flavor.name} className="flex items-center gap-2 cursor-pointer text-base">
                      <Checkbox
                        id={flavor.name}
                        checked={config.flavors.includes(flavor.name)}
                        onCheckedChange={(checked) => handleFlavorChange(flavor.name, !!checked)}
                      />
                      {flavor.name}
                    </Label>
                    <span className="text-sm text-muted-foreground">+${flavor.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-muted-foreground">No flavor options available.</p>}
        </IngredientGroup>

        <IngredientGroup title="Toppings" icon={<Cherry />}>
          {availableToppings.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {availableToppings.map((topping) => (
                <div key={topping.name} className="flex items-center justify-between">
                  <Label htmlFor={topping.name} className="flex items-center gap-2 cursor-pointer text-base">
                    <Checkbox
                      id={topping.name}
                      checked={config.toppings.includes(topping.name)}
                      onCheckedChange={(checked) => handleToppingChange(topping.name, !!checked)}
                    />
                    {topping.name}
                  </Label>
                  <span className="text-sm text-muted-foreground">+${topping.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-muted-foreground">No topping options available.</p>}
        </IngredientGroup>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline text-2xl">
              <BrainCircuit />
              Smart Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={handleGetSuggestions} disabled={isLoadingSuggestions}>
              {isLoadingSuggestions ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait</>
              ) : (
                'Suggest Flavors'
              )}
            </Button>
            {suggestedFlavors.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="font-semibold">Try adding one of these:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedFlavors.map((flavor) => (
                    <Button key={flavor} variant="outline" size="sm" onClick={() => handleFlavorChange(flavor, true)}>
                      Add {flavor}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

      </div>

      <div className="space-y-6 lg:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Creation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex h-80 items-center justify-center rounded-lg bg-card-foreground/5 p-4">
              <AnimatedCup config={config} flavorOptions={flavorOptions} />
            </div>

            <div id="order-summary" className="space-y-3">
              <h3 className="font-headline text-xl">Order Summary</h3>
              <div className="space-y-1 text-muted-foreground">
                <div className="flex justify-between"><p>Base Price</p><span>${basePrice.toFixed(2)}</span></div>
                {config.milk && <div className="flex justify-between"><p>{config.milk}</p><span>+${(milkOptions.find(m => m.name === config.milk)?.price ?? 0).toFixed(2)}</span></div>}
                {config.flavors.map(f => <div className="flex justify-between" key={f}><p>{f} Syrup</p><span>+${(flavorOptions.find(fl => fl.name === f)?.price ?? 0).toFixed(2)}</span></div>)}
                {config.toppings.map(t => <div className="flex justify-between" key={t}><p>{t}</p><span>+${(toppingOptions.find(to => to.name === t)?.price ?? 0).toFixed(2)}</span></div>)}
              </div>
              <Separator />
              <div className="flex justify-between text-xl font-bold">
                <p>Total</p>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleSave} variant="secondary" className="flex-1"><Save className="mr-2 h-4 w-4" /> Save</Button>
              <Button onClick={handleLoad} variant="secondary" className="flex-1"><Star className="mr-2 h-4 w-4" /> Load</Button>
            </div>
          </CardContent>
          <CardFooter>
            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleAddToCart} disabled={!config.milk}>
                <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
