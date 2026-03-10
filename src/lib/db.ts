
// This file now interacts with MongoDB instead of in-memory data.
import clientPromise from './mongodb';
import type { Ingredient, Product } from '@/types';

type IngredientType = 'milk' | 'flavor' | 'topping';

async function getDb() {
  const client = await clientPromise;
  return client.db(); // Assumes you have configured a default DB in your connection string
}

const mapId = (doc: any) => {
    const { _id, ...rest } = doc;
    return { ...rest, id: _id.toString() };
};

export async function getProducts() {
  const db = await getDb();
  const products = await db.collection<Product>('products').find({}).toArray();
  // The _id field from MongoDB is an object. We need to convert it to a string for React keys.
  const mappedProducts = products.map(mapId);
  return { 
    coffeeProducts: mappedProducts.filter(p => p.type === 'coffee'),
    snackProducts: mappedProducts.filter(p => p.type === 'snack')
  };
}

export async function getIngredients() {
  const db = await getDb();
  const milkOptions = (await db.collection<Ingredient>('ingredients').find({ type: 'milk' }).toArray()).map(mapId);

  const flavorOptions = (await db.collection<Ingredient>('ingredients').find({ type: 'flavor' }).toArray()).map(mapId);
  const toppingOptions = (await db.collection<Ingredient>('ingredients').find({ type: 'topping' }).toArray()).map(mapId);
  return { milkOptions, flavorOptions, toppingOptions };
}

export async function updateIngredientStock(type: IngredientType, name: string, inStock: boolean) {
  const db = await getDb();
  const result = await db.collection('ingredients').updateOne(
    { name: name, type: type },
    { $set: { inStock: inStock } }
  );

  if (result.matchedCount === 0) {
    throw new Error(`Ingredient ${name} of type ${type} not found.`);
  }
  return { success: true };
}
