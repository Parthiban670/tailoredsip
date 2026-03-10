'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Star, Tag } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';

const banners = [
  {
    title: 'Customize Your Perfect Drink',
    description: 'Use our smart AI-powered customizer to create a beverage that is uniquely yours. Endless possibilities await!',
    href: '/customize',
    cta: 'Start Customizing',
    icon: Sparkles,
    image: '/images/coffee-art.jpg',
    imageHint: 'coffee art',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-900',
  },
  {
    title: "This Week's Combo Deal",
    description: 'Get a Large Caramel Latte and a Chocolate Chip Cookie for just $6.00. A perfect pairing!',
    href: '#',
    cta: 'View Combo',
    icon: Star,
    image: '/images/caramel_latte.jpg',
    imageHint: 'coffee cookie',
    bgColor: 'bg-teal-50',
    textColor: 'text-teal-900',
  },
  {
    title: '20% Off All Iced Drinks',
    description: 'Beat the heat with our refreshing selection of iced coffees and teas. Limited time offer!',
    href: '#',
    cta: 'Shop Now',
    icon: Tag,
    image: '/images/iced_mocha.jpg',
    imageHint: 'iced latte',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-900',
  },
];

export function HeroBanners() {
    return (
        <section id="deals" className="container mx-auto py-8">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {banners.map((banner, index) => (
                <CarouselItem key={index}>
                  <div className={`overflow-hidden rounded-lg ${banner.bgColor} dark:bg-card`}>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="p-8 md:p-12 order-last md:order-first">
                            <banner.icon className={`h-12 w-12 mb-4 ${banner.textColor} dark:text-accent`} />
                            <h2 className={`text-3xl md:text-4xl font-headline font-bold ${banner.textColor} dark:text-primary-foreground`}>{banner.title}</h2>
                            <p className={`mt-2 text-lg ${banner.textColor}/80 dark:text-muted-foreground`}>{banner.description}</p>
                            <Button asChild className="mt-6" size="lg">
                                <Link href={banner.href}>
                                    {banner.cta} <ArrowRight className="ml-2" />
                                </Link>
                            </Button>
                        </div>
                        <div className="h-64 md:h-[400px] order-first md:order-last">
                           <Image
                                src={banner.image}
                                alt={banner.title}
                                width={600}
                                height={400}
                                data-ai-hint={banner.imageHint}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-[-16px] hidden xl:flex" />
            <CarouselNext className="right-[-16px] hidden xl:flex"/>
          </Carousel>
        </section>
    );
}
