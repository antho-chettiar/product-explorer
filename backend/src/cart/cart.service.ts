import { Injectable } from '@nestjs/common';

@Injectable()
export class CartService {
  private carts: { [userId: string]: any[] } = {};

  // Add item to cart
  addToCart(userId: string, product: any) {
    if (!this.carts[userId]) {
      this.carts[userId] = [];
    }
    this.carts[userId].push(product);
    return this.carts[userId];
  }

  // Get cart items
  getCart(userId: string) {
    return this.carts[userId] || [];
  }

  // Remove item from cart
  removeFromCart(userId: string, productId: number) {
    if (!this.carts[userId]) return [];
    this.carts[userId] = this.carts[userId].filter(
      (item) => item.id !== productId,
    );
    return this.carts[userId];
  }
}
