
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const checkoutSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  address: z.string().min(10, { message: 'Please enter a valid shipping address.' }),
  city: z.string().min(2, { message: 'Please enter a city.' }),
  zip: z.string().regex(/^\d{5}$/, { message: 'Please enter a valid 5-digit zip code.' }),
  cardName: z.string().min(2, { message: 'Name on card is required.' }),
  cardNumber: z.string().regex(/^\d{16}$/, { message: 'Card number must be 16 digits.' }),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'Format MM/YY.' }),
  cardCVC: z.string().regex(/^\d{3,4}$/, { message: 'CVC must be 3 or 4 digits.' }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: '', email: '', address: '', city: '', zip: '',
      cardName: '', cardNumber: '', cardExpiry: '', cardCVC: '',
    },
  });

  useEffect(() => {
    // Redirect to home if cart is empty. This must be in a useEffect hook.
    if (items.length === 0) {
       router.push('/');
    }
  }, [items, router]);

  // Render nothing while redirecting or if cart is empty.
  if (items.length === 0) {
     return null;
  }
  
  const generateAndDownloadPdf = (formData: CheckoutFormValues) => {
    const doc = new jsPDF();
    const orderId = `TS-${Date.now().toString().slice(-6)}`;

    // Header
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('TailoredSip Invoice', 105, 20, { align: 'center' });

    // Customer and Order Details
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Bill To: ${formData.name}`, 14, 40);
    doc.text(`Address: ${formData.address}, ${formData.city}, ${formData.zip}`, 14, 47);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 140, 40);
    doc.text(`Order ID: ${orderId}`, 140, 47);


    // Table of items
    autoTable(doc, {
      startY: 60,
      head: [['Item', 'Quantity', 'Unit Price', 'Total']],
      body: items.map(item => [
        item.name,
        item.quantity,
        `$${item.price.toFixed(2)}`,
        `$${(item.price * item.quantity).toFixed(2)}`
      ]),
      theme: 'striped',
      headStyles: { fillColor: [26, 41, 64] },
    });

    // Total
    const finalY = (doc as any).lastAutoTable.finalY;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Total:', 148, finalY + 15);
    doc.text(`$${totalPrice.toFixed(2)}`, 175, finalY + 15, {align: 'right'});

    // Footer
    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('Thank you for your purchase!', 105, pageHeight - 10, { align: 'center' });

    doc.save(`TailoredSip-Invoice-${orderId}.pdf`);
  };


  const onSubmit = (data: CheckoutFormValues) => {
    console.log('Form Submitted (mock):', data);
    toast({
      title: 'Generating Invoice...',
      description: 'Your invoice will be downloaded shortly.',
    });
    
    generateAndDownloadPdf(data);
    
    setTimeout(() => {
        toast({
          title: 'Processing Order...',
          description: 'Your payment is being (mock) processed.',
        });
        clearCart();
        router.push('/order-confirmation');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h1 className="text-4xl font-headline font-bold text-primary mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <Card>
                  <CardHeader><CardTitle>Shipping Information</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <FormField name="name" control={form.control} render={({ field }) => (
                      <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField name="email" control={form.control} render={({ field }) => (
                      <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField name="address" control={form.control} render={({ field }) => (
                      <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="123 Main St" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <div className="grid grid-cols-2 gap-4">
                        <FormField name="city" control={form.control} render={({ field }) => (
                            <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField name="zip" control={form.control} render={({ field }) => (
                            <FormItem><FormLabel>ZIP Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                     </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Payment Information</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <FormField name="cardName" control={form.control} render={({ field }) => (
                      <FormItem><FormLabel>Name on Card</FormLabel><FormControl><Input placeholder="John M Doe" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField name="cardNumber" control={form.control} render={({ field }) => (
                      <FormItem><FormLabel>Card Number</FormLabel><FormControl><Input placeholder="**** **** **** ****" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField name="cardExpiry" control={form.control} render={({ field }) => (
                        <FormItem><FormLabel>Expiry Date</FormLabel><FormControl><Input placeholder="MM/YY" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField name="cardCVC" control={form.control} render={({ field }) => (
                        <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                  </CardContent>
                </Card>
                <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Processing...' : `Pay $${totalPrice.toFixed(2)}`}
                </Button>
              </form>
            </Form>
          </div>
          <div className="lg:col-span-1">
             <div className="p-6 rounded-lg bg-card border sticky top-24">
                <h2 className="text-2xl font-headline font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                    {items.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                            <span>{item.name} x {item.quantity}</span>
                            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
