'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { OrderTracker } from '@/components/order-tracker';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function OrderConfirmationPage() {
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    // Generate a mock order ID on the client to avoid hydration mismatch
    setOrderId(`TS-${Date.now().toString().slice(-6)}`);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
           <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline font-bold text-primary">Thank you for your order!</CardTitle>
            <CardDescription className="text-muted-foreground">
                {orderId ? (
                    <>Your order <span className="font-semibold text-primary">{orderId}</span> has been placed.</>
                ) : (
                    'Your order has been placed.'
                )}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-6 md:p-10">
            <h2 className="text-2xl font-headline font-semibold mb-8">Live Order Tracking</h2>
            <OrderTracker />
            <Button asChild className="mt-12">
                <Link href="/">Continue Shopping</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
