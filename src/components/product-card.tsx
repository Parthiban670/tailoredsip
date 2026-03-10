'use client';

import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card';
import { useCart } from '@/context/cart-context';

export function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();
    
    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <CardContent className="p-0">
                <div className="aspect-[4/3] w-full overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={600}
                        height={400}
                        data-ai-hint={product.imageHint}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                </div>
                <div className="p-4">
                    <CardTitle className="text-lg font-body font-bold">{product.name}</CardTitle>
                    <CardDescription className="mt-1 h-10 text-sm">{product.description}</CardDescription>
                </div>
            </CardContent>
            <CardFooter className="mt-auto flex items-center justify-between p-4 pt-0">
                <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
                <Button variant="secondary" onClick={handleAddToCart}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                </Button>
            </CardFooter>
        </Card>
    );
}
