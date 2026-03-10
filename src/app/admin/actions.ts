
'use server';

import { revalidatePath } from 'next/cache';
import { updateIngredientStock as dbUpdateStock } from '@/lib/db';

export async function updateIngredientStock(type: 'milk' | 'flavor' | 'topping', name: string, inStock: boolean) {
  try {
    await dbUpdateStock(type, name, inStock);
    revalidatePath('/admin');
    revalidatePath('/customize');
    return { success: true };
  } catch (error) {
    console.error('Failed to update stock:', error);
    return { error: 'Failed to update stock.' };
  }
}
