'use client';

import React from 'react';
import type { DrinkConfiguration, Ingredient } from '@/types';
import { cn } from '@/lib/utils';

const milkColorMap: { [key:string]: string } = {
  'Dairy Milk': '#FFFFFF',
  'Oat Milk': '#EAE8E3',
  'Almond Milk': '#FAEBD7',
  'Soy Milk': '#E3D6C5',
};

const flavorColorMap: { [key: string]: string } = {
  'Vanilla': 'rgba(243, 229, 171, 0.7)',
  'Caramel': 'rgba(218, 165, 32, 0.7)',
  'Hazelnut': 'rgba(150, 105, 25, 0.7)',
  'Mocha': 'rgba(123, 63, 0, 0.7)',
  'Peppermint': 'rgba(233, 116, 81, 0.7)',
};

const toppingColorMap: { [key: string]: string } = {
  'Chocolate Drizzle': '#4B3621',
  'Caramel Drizzle': '#C68E17',
  'Cinnamon': '#D2691E',
};


function DairyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 28" className={cn("w-4 h-5", className)} fill="currentColor">
        <path d="M10 24C10 24 4 18 4 12C4 6.47715 7.13401 2 10 2C12.866 2 16 6.47715 16 12C16 18 10 24 10 24Z" />
    </svg>
  );
}

function OatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 16" className={cn("w-2 h-4", className)} fill="currentColor">
      <ellipse cx="5" cy="8" rx="4" ry="7.5" />
    </svg>
  );
}

function AlmondIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("w-3 h-4", className)} fill="currentColor">
        <path d="M8 0C2.9 0 0 3.6 0 8s2.9 8 8 8 8-3.6 8-8-3.1-8-8-8z"/>
    </svg>
  )
}

function SoyIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={cn("w-4 h-4", className)} fill="currentColor">
            <path d="M17.6,5.5C14.7,2.8,10.1,2.5,7,5.6S3.6,13.3,6.5,16.5c3.2,3.5,8.5,3.5,11.8,0C21.4,13.2,21.1,8.1,17.6,5.5z M12,15c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S13.7,15,12,15z" />
        </svg>
    );
}

const MilkPattern = ({ milkType }: { milkType: string }) => {
  const Icon = {
    'Dairy Milk': DairyIcon,
    'Oat Milk': OatIcon,
    'Almond Milk': AlmondIcon,
    'Soy Milk': SoyIcon,
  }[milkType] as React.ComponentType<{ className?: string }> | undefined;

  if (!Icon) return null;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <Icon key={i} className="absolute text-foreground/50 opacity-50" style={{
          top: `${5 + Math.random() * 85}%`,
          left: `${5 + Math.random() * 85}%`,
          transform: `rotate(${Math.random() * 360}deg)`
        }} />
      ))}
    </div>
  )
}


function Drizzle({ color }: { color: string }) {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full animate-drizzle-in">
        <svg viewBox="0 0 100 20" className="absolute top-0 w-full h-auto overflow-visible">
          <path d="M 10 5 C 20 15, 30 -5, 40 10 S 60 -10, 70 12 S 90 0, 90 5" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 100 20" className="absolute top-2 w-full h-auto overflow-visible">
          <path d="M 5 8 C 15 -2, 25 18, 35 8 S 55 20, 65 5 S 85 15, 95 8" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </>
  )
}

function Sprinkles({ color }: { color: string }) {
  return (
    <div className="absolute top-2 left-0 w-full h-8 animate-sprinkle-in">
      {[...Array(15)].map((_, i) => (
        <div key={i}
          className="absolute rounded-full"
          style={{
            backgroundColor: color,
            width: '3px',
            height: '3px',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 90}deg)`
          }}
        />
      ))}
    </div>
  )
}

export function AnimatedCup({ config, flavorOptions }: { config: DrinkConfiguration, flavorOptions: Ingredient[] }) {
  const milkColor = milkColorMap[config.milk] || '#FFFFFF';
  const totalLiquidParts = 2 + config.flavors.length; // Giving milk more presence
  const milkHeight = (100 * 2) / totalLiquidParts;
  const flavorHeight = 100 / totalLiquidParts;

  const hasWhippedCream = config.toppings.includes('Whipped Cream');

  return (
    <div className="relative mx-auto h-64 w-48">
      {/* Cup SVG */}
      <svg
        viewBox="0 0 100 120"
        className="h-full w-full"
        style={{ filter: 'drop-shadow(0 10px 8px rgb(0 0 0 / 0.1))' }}
      >
        <defs>
            <linearGradient id="cupGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FDFCFB" />
                <stop offset="50%" stopColor="#EFEBE9" />
                <stop offset="100%" stopColor="#FDFCFB" />
            </linearGradient>
        </defs>
        <path
          d="M10 10 H90 L80 110 H20 L10 10 Z"
          fill="url(#cupGradient)"
          stroke="#D7CCC8"
          strokeWidth="1"
        />
        <path
          d="M80 30 C 95 40, 95 80, 80 90"
          fill="none"
          stroke="#D7CCC8"
          strokeWidth="1"
        />
        <path
          d="M12 12 H88 L78.5 108 H21.5 L12 12 Z"
          fill="rgba(0,0,0,0.02)"
        />
      </svg>

      {/* Liquid container */}
      <div className="absolute bottom-[12px] left-[13%] right-[13%] top-[12px] overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 10% 100%)' }}>
        <div className="absolute bottom-0 h-full w-full flex flex-col-reverse">
          {/* Milk */}
          <div
            className="relative w-full transition-all duration-700 ease-in-out"
            style={{
              height: `${config.milk ? milkHeight : 0}%`,
              backgroundColor: milkColor,
              opacity: config.milk ? 1 : 0,
            }}
          >
            {config.milk && <MilkPattern milkType={config.milk} />}
          </div>
          {/* Flavors */}
          {flavorOptions.map((flavor) => {
            const isSelected = config.flavors.includes(flavor.name);
            return (
              <div
                key={flavor.name}
                className="w-full transition-all duration-700 ease-in-out"
                style={{
                  height: `${isSelected ? flavorHeight : 0}%`,
                  backgroundColor: flavorColorMap[flavor.name] || '#ccc',
                  opacity: isSelected ? 1 : 0,
                }}
              />
            );
          })}
        </div>
      </div>
      
      {/* Toppings */}
      <div className="absolute top-[8px] left-[15%] right-[15%] h-[92%]">
        {hasWhippedCream && (
          <div 
            className="absolute -top-3 left-1/2 -translate-x-1/2 h-10 w-[110%] origin-bottom transition-transform duration-500 ease-out"
            style={{ transform: hasWhippedCream ? 'scale(1)' : 'scale(0)' }}
          >
              <svg viewBox="0 0 100 40" className="w-full h-full drop-shadow-sm">
                  <path d="M 5 35 C 10 0, 40 -10, 50 15 S 70 0, 95 35" fill="rgba(255, 255, 255, 0.95)" />
                  <path d="M 15 35 C 20 10, 40 5, 50 20 S 65 10, 85 35" fill="rgba(255, 255, 255, 0.9)" />
              </svg>
          </div>
        )}
        {config.toppings.includes('Chocolate Drizzle') && <Drizzle color={toppingColorMap['Chocolate Drizzle']} />}
        {config.toppings.includes('Caramel Drizzle') && <Drizzle color={toppingColorMap['Caramel Drizzle']} />}
        {config.toppings.includes('Cinnamon') && <Sprinkles color={toppingColorMap['Cinnamon']} />}
      </div>
    </div>
  );
}
