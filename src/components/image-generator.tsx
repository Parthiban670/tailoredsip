
'use client';

import { useState } from 'react';
import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { generateAndUpdateImage } from '@/app/admin/image-generator/actions';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ImageGeneratorProps {
  initialProducts: Product[];
}

export function ImageGenerator({ initialProducts }: ImageGeneratorProps) {
  const [products, setProducts] = useState(initialProducts);
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async (product: Product) => {
    setGeneratingId(product.id);
    const prompt = `A photorealistic, professionally shot image of ${product.name}, a popular cafe item. ${product.description}. Centered, high-detail, delicious-looking, on a clean cafe-style background.`;
    
    const result = await generateAndUpdateImage(product.id, prompt);
    
    if (result.success && result.newImage) {
      setProducts((prevProducts) =>
        prevProducts.map((p) =>
          p.id === product.id ? { ...p, image: result.newImage! } : p
        )
      );
      toast({
        title: 'Image Generated!',
        description: `Successfully updated the image for ${product.name}.`,
      });
    } else {
      toast({
        title: 'Generation Failed',
        description: result.error,
        variant: 'destructive',
      });
    }

    setGeneratingId(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card key={product.id}>
          <CardHeader>
            <CardTitle>{product.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-md overflow-hidden relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                style={{ objectFit: 'cover' }}
              />
              {generatingId === product.id && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Loader2 className="h-10 w-10 text-white animate-spin" />
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={() => handleGenerate(product)}
              disabled={!!generatingId}
            >
              {generatingId === product.id ? (
                'Generating...'
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate New Image
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
