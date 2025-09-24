import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // Add to cart
  @Post('add')
  addToCart(@Body() body: { userId: string; product: any }) {
    return this.cartService.addToCart(body.userId, body.product);
  }

  // Get cart by userId
  @Get(':userId')
  getCart(@Param('userId') userId: string) {
    return this.cartService.getCart(userId);
  }

  // Remove from cart
  @Delete(':userId/:productId')
  removeFromCart(
    @Param('userId') userId: string,
    @Param('productId') productId: string,
  ) {
    return this.cartService.removeFromCart(userId, Number(productId));
  }
}
