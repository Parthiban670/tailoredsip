'use server';
/**
 * @fileOverview Provides drink recommendations based on user preferences.
 *
 * - recommendDrink - A function that suggests a drink from the menu.
 * - RecommendDrinkInput - The input type for the recommendDrink function.
 * - RecommendDrinkOutput - The return type for the recommendDrink function.
 */

import { getProducts } from '@/lib/db';

// These types are compatible with the original AI flow, so the frontend doesn't need changes.
export interface RecommendDrinkInput {
  temp: string;
  sweetness: string;
  profile: string;
  caffeine: string; // This is not used in the current logic due to data limitations.
}

export interface RecommendDrinkOutput {
  recommendations: {
    productId: string;
    reasoning: string;
  }[];
}

export async function recommendDrink(input: RecommendDrinkInput): Promise<RecommendDrinkOutput> {
  const { coffeeProducts } = await getProducts();

  const scoredProducts = coffeeProducts.map(product => {
    let score = 0;
    const name = product.name.toLowerCase();

    // Score based on profile
    if (input.profile === 'Classic Coffee') {
      if (['espresso', 'americano', 'flat white', 'cappuccino'].some(p => name.includes(p))) {
        score += 3;
      }
    } else if (input.profile === 'Chocolatey & Rich') {
      if (name.includes('mocha')) {
        score += 3;
      }
    } else if (input.profile === 'Sweet & Nutty') {
      // Assuming caramel is the closest to sweet & nutty
      if (name.includes('caramel')) {
        score += 3;
      }
    }

    // Score based on sweetness
    if (input.sweetness === 'Very sweet') {
      if (name.includes('caramel') || name.includes('mocha')) {
        score += 2;
      }
    } else if (input.sweetness === 'A little sweet') {
        if (name.includes('latte') || name.includes('cappuccino')) {
            score += 1;
        }
    } else if (input.sweetness === 'Not sweet') {
      if (name.includes('espresso') || name.includes('americano')) {
        score += 2;
      }
      if (name.includes('caramel') || name.includes('mocha')) {
        score -= 2; // Penalize sweet drinks
      }
    }
    
    // Score based on temperature
    if (input.temp === 'Cold') {
        if (name.includes('iced')) {
            score += 3;
        } else {
            score -= 1; // Penalize hot drinks
        }
    } else if (input.temp === 'Hot') {
        if (!name.includes('iced')) {
            score += 1;
        } else {
            score -= 3; // Heavily penalize iced drinks
        }
    }

    return { ...product, score };
  });

  scoredProducts.sort((a, b) => b.score - a.score);

  const topRecommendations = scoredProducts.slice(0, 2).filter(p => p.score > 0);

  // Fallback: if no product has a positive score, recommend the highest scoring one anyway.
  if (topRecommendations.length === 0 && scoredProducts.length > 0) {
      topRecommendations.push(scoredProducts[0]);
  }

  const recommendations = topRecommendations.map(product => ({
    productId: product.id,
    reasoning: `Based on your preference for a ${input.profile.toLowerCase()} and ${input.sweetness.toLowerCase()} drink, we think you'll enjoy this.`,
  }));

  return { recommendations };
}
