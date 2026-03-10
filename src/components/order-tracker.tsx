'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, Package, Truck, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const trackingSteps = [
  { name: 'Order Placed', icon: CheckCircle2, description: 'We have received your order.' },
  { name: 'Preparing Your Order', icon: Package, description: 'Your items are being prepared and packed.' },
  { name: 'Out for Delivery', icon: Truck, description: 'Our delivery partner is on their way.' },
  { name: 'Delivered', icon: Home, description: 'Your order has arrived. Enjoy!' },
];

export function OrderTracker() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Mock progress simulation
    if (currentStep < trackingSteps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prevStep => prevStep + 1);
      }, 3000); // 3 seconds delay for each step
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  return (
    <div className="w-full max-w-md">
      <div className="space-y-8">
        {trackingSteps.map((step, index) => (
          <div key={step.name} className="flex items-start">
            <div className="flex flex-col items-center mr-4">
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-300',
                  index <= currentStep
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-muted border-border text-muted-foreground'
                )}
              >
                <step.icon className="h-5 w-5" />
              </div>
              {index < trackingSteps.length - 1 && (
                <div
                  className={cn(
                    'mt-2 h-16 w-0.5 transition-colors duration-300',
                    index < currentStep ? 'bg-primary' : 'bg-border'
                  )}
                />
              )}
            </div>
            <div className={cn('pt-1.5 transition-opacity duration-300', index > currentStep && 'opacity-50')}>
              <h3 className="font-semibold">{step.name}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
