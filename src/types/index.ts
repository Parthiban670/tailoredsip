
import { type ObjectId } from 'mongodb';

export interface Ingredient {
    id: string; // This will be the string version of _id
  _id: ObjectId | string;
  type: 'milk' | 'flavor' | 'topping';
  name: string;
  price: number;
  inStock: boolean;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface DrinkConfiguration {
  milk: string;
  flavors: string[];
  sweetness: number;
  toppings: string[];
}

export interface Product {
  _id: ObjectId | string; // Can be ObjectId from DB or string after serialization
  id: string; // This will be the string version of _id
  type: 'coffee' | 'snack';
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
}

export interface CustomDrink {
  id: string; // Unique ID for the cart, e.g., from Date.now()
  name: 'Custom Drink';
  price: number;
  configuration: DrinkConfiguration;
  image: string;
  imageHint: string;
}

export type CartItem = (Omit<Product, '_id'> | CustomDrink) & {
  quantity: number;
};

export interface User {
    _id: ObjectId;
    id: string;
    name: string;
    email: string;
}

export interface OrderItem {
    name: string;
    quantity: number;
    price: number; // Price per item at time of purchase
}

export interface Order {
    _id: ObjectId;
    id: string;
    userId: string;
    date: string;
    total: number;
    status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
    items: OrderItem[];
    shippingDetails: {
        name: string;
        email: string;
        address: string;
        city: string;
        zip: string;
    };
}
