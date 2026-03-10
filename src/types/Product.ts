import type { ObjectId } from 'mongodb';


export interface Product {
  _id: ObjectId;
  _id: ObjectId | string; // MongoDB's default primary key
  id: string; // This will be the string version of _id
  type: 'coffee' | 'snack';
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
}
