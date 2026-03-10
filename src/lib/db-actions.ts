
'use server';

// This file contains server-only actions that interact with the database.
// These functions are safe to call from Client Components.

import type { User, Order } from '@/types';

// Mock data, as we haven't migrated users/orders to MongoDB yet.
const users: User[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
];

const orders: Order[] = [
    { id: 'ord-001', userId: '1', date: '2023-10-26', total: 12.75, status: 'Delivered', items: [{ name: 'Custom Drink', quantity: 1 }, { name: 'Almond Croissant', quantity: 2 }] },
    { id: 'ord-002', userId: '1', date: '2023-10-28', total: 7.25, status: 'Delivered', items: [{ name: 'Caramel Latte', quantity: 1 }, { name: 'Chocolate Chip Cookie', quantity: 1 }] },
    { id: 'ord-003', userId: '1', date: '2023-11-01', total: 8.50, status: 'Processing', items: [{ name: 'Custom Drink', quantity: 2 }] },
];

export async function getMockUser(email: string): Promise<User | undefined> {
    console.log(`[Server Action] Fetching user for email: ${email}`);
    // In a real app, this would query MongoDB.
    await new Promise(resolve => setTimeout(resolve, 200));
    return users.find(u => u.email === email);
}

export async function getOrdersForUser(userId: string): Promise<Order[]> {
    console.log(`[Server Action] Fetching orders for user: ${userId}`);
    // In a real app, this would query MongoDB.
    await new Promise(resolve => setTimeout(resolve, 200));
    return orders.filter(o => o.userId === userId);
}
