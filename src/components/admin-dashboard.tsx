
'use client';

import { useState, useTransition } from 'react';
import type { Ingredient } from '@/types';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { updateIngredientStock } from '@/app/admin/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface AdminDashboardProps {
  initialIngredients: {
    milkOptions: Ingredient[];
    flavorOptions: Ingredient[];
    toppingOptions: Ingredient[];
  };
}

function IngredientList({ title, ingredients, type }: { title: string; ingredients: Ingredient[]; type: 'milk' | 'flavor' | 'topping' }) {
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    const handleStockChange = (name: string, inStock: boolean) => {
        startTransition(async () => {
            const result = await updateIngredientStock(type, name, inStock);
            if (result?.error) {
                toast({
                    title: 'Error updating stock',
                    description: result.error,
                    variant: 'destructive',
                });
            } else {
                 toast({
                    title: 'Stock Updated',
                    description: `${name} is now ${inStock ? 'in stock' : 'out of stock'}.`,
                });
            }
        });
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            {title}
            {isPending && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ingredients.map((ingredient) => (
          <div key={ingredient.name} className="flex items-center justify-between space-x-2 rounded-lg border p-4">
            <Label htmlFor={`${type}-${ingredient.name}`} className="font-medium">
              {ingredient.name}
            </Label>
            <Switch
              id={`${type}-${ingredient.name}`}
              checked={ingredient.inStock}
              onCheckedChange={(checked) => handleStockChange(ingredient.name, checked)}
              disabled={isPending}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function AdminDashboard({ initialIngredients }: AdminDashboardProps) {
  return (
    <div className="space-y-8">
      <IngredientList title="Milk Options" ingredients={initialIngredients.milkOptions} type="milk" />
      <IngredientList title="Flavor Options" ingredients={initialIngredients.flavorOptions} type="flavor" />
      <IngredientList title="Topping Options" ingredients={initialIngredients.toppingOptions} type="topping" />
    </div>
  );
}
