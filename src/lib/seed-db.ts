// This is a special, one-time-use script to update the data in your MongoDB database.
// After the app is running, you can delete this file.
import 'dotenv/config'; // Load environment variables from .env file
import { MongoClient } from 'mongodb';
import fs from 'fs/promises';
import path from 'path';

if (!process.env.MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
}

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function seedDatabase() {
  try {
    await client.connect();
    console.log('Connected to MongoDB...');
    const db = client.db();

    // Clear existing products
    await db.collection('products').deleteMany({});
    console.log('Cleared existing products collection.');

    // Load new product data from JSON file
    const productsPath = path.join(process.cwd(), 'products.json');
    const productsData = await fs.readFile(productsPath, 'utf-8');
    const products = JSON.parse(productsData);

    // Insert new data
    await db.collection('products').insertMany(products);
    console.log(`${products.length} products have been successfully inserted.`);

  } catch (error) {
    console.error('Error seeding the database:', error);
  } finally {
    await client.close();
    console.log('MongoDB connection closed.');
  }
}

seedDatabase();