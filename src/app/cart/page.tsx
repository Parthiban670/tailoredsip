'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import type { CartItem, CustomDrink } from '@/types';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';

function CustomDrinkDetails({ item }: { item: CustomDrink }) {
  const { configuration: config } = item;
  const details = [
    config.milk,
    ...config.flavors,
    ...config.toppings,
    `${config.sweetness}% sweetness`,
  ].filter(Boolean);

  return (
    <p className="text-xs text-muted-foreground">
      {details.join(', ')}
    </p>
  );
}

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart, itemCount } = useCart();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <header className="mb-8">
          <h1 className="text-4xl font-headline font-bold text-primary">Your Cart</h1>
          <p className="text-muted-foreground mt-2">{itemCount} item(s) in your cart</p>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg bg-card border">
            <ShoppingCart className="h-24 w-24 text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild>
              <Link href="/#menu">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ScrollArea className="h-[50vh] pr-4">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-4 p-4 rounded-lg bg-card border">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        data-ai-hint={item.imageHint}
                        className="rounded-md object-cover aspect-square"
                      />
                      <div className="flex-grow">
                        <h3 className="font-semibold">{item.name}</h3>
                        {'configuration' in item && <CustomDrinkDetails item={item as CustomDrink} />}
                        <p className="text-primary font-bold mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4" /></Button>
                        <Input type="number" value={item.quantity} readOnly className="w-16 text-center" />
                        <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4" /></Button>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <Button variant="outline" className="mt-4" onClick={clearCart}>Clear Cart</Button>
            </div>
            
            <div className="lg:col-span-1">
              <div className="p-6 rounded-lg bg-card border sticky top-24">
                <h2 className="text-2xl font-headline font-semibold mb-4">Order Summary</h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <Button asChild size="lg" className="w-full mt-6">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
