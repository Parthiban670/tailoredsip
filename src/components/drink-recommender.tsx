'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Bot, Loader2, Sparkles, Coffee } from 'lucide-react';
import { recommendDrink } from '@/ai/flows/recommend-drink-flow';
import type { Product } from '@/types/Product';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { ProductCard } from './product-card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const recommendationSchema = z.object({
  temp: z.string({ required_error: 'Please select a temperature.' }),
  sweetness: z.string({ required_error: 'Please select a sweetness level.' }),
  profile: z.string({ required_error: 'Please select a flavor profile.' }),
  caffeine: z.string({ required_error: 'Please select a caffeine level.' }),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

interface DrinkRecommenderProps {
  coffeeProducts: Product[];
}

interface RecommendationResult {
    product: Product;
    reasoning: string;
}

export function DrinkRecommender({ coffeeProducts }: DrinkRecommenderProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
  });

  const onSubmit = async (data: RecommendationFormValues) => {
    setIsLoading(true);
    setRecommendations([]);
    try {
      const result = await recommendDrink(data);
      if (result.recommendations.length > 0) {
        const foundProducts = result.recommendations
            .map(rec => {
                const product = coffeeProducts.find(p => p.id === rec.productId);
                return product ? { product, reasoning: rec.reasoning } : null;
            })
            .filter((p): p is RecommendationResult => p !== null);
        
        setRecommendations(foundProducts);

        if(foundProducts.length === 0) {
             toast({
                title: "No Match Found",
                description: "Our AI couldn't find a perfect match. Try different options!",
                variant: 'destructive',
            });
        }
      } else {
        toast({
          title: "No Match Found",
          description: "Our AI couldn't find a perfect match. Try different options!",
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error getting recommendation:', error);
      toast({
        title: 'Recommendation Error',
        description: 'Could not fetch recommendations at this time.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Barista Questionnaire</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="temp"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg">Hot or Cold?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Hot" /></FormControl>
                          <FormLabel className="font-normal">Hot</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Cold" /></FormControl>
                          <FormLabel className="font-normal">Cold</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="I don't mind" /></FormControl>
                          <FormLabel className="font-normal">I don't mind</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sweetness"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg">How sweet?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Not sweet" /></FormControl>
                          <FormLabel className="font-normal">Not sweet at all</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="A little sweet" /></FormControl>
                          <FormLabel className="font-normal">A little sweet</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Very sweet" /></FormControl>
                          <FormLabel className="font-normal">Very sweet</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="profile"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg">Flavor Profile?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Classic Coffee" /></FormControl>
                          <FormLabel className="font-normal">Classic Coffee Taste</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Chocolatey & Rich" /></FormControl>
                          <FormLabel className="font-normal">Chocolatey & Rich</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Sweet & Nutty" /></FormControl>
                          <FormLabel className="font-normal">Sweet & Nutty</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

                <FormField
                control={form.control}
                name="caffeine"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-lg">Caffeine Kick?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="High" /></FormControl>
                          <FormLabel className="font-normal">High</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Medium" /></FormControl>
                          <FormLabel className="font-normal">Medium</FormLabel>
                        </FormItem>
                         <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value="Low/Decaf" /></FormControl>
                          <FormLabel className="font-normal">Low / Decaf</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Asking the Barista...</>
                ) : (
                  <><Sparkles className="mr-2 h-4 w-4" /> Find My Drink</>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {recommendations.length > 0 && (
        <div className="mt-12">
            <header className="mb-8 text-center">
                 <h2 className="text-3xl font-headline font-bold text-primary">Our Recommendation For You!</h2>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {recommendations.map(rec => (
                    <div key={rec.product.id}>
                        <ProductCard product={rec.product} />
                        <Alert className="mt-4">
                            <Coffee className="h-4 w-4" />
                            <AlertTitle>Barista's Note</AlertTitle>
                            <AlertDescription>
                                {rec.reasoning}
                            </AlertDescription>
                        </Alert>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
