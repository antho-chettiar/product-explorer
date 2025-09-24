import { Controller, Get, Param } from '@nestjs/common';
import { ProductDetailsService } from './product-details.service';

@Controller('product')
export class ProductDetailsController {
  constructor(private readonly productDetailsService: ProductDetailsService) {}

  @Get(':productId')
  async getProduct(@Param('productId') productId: string) {
    return this.productDetailsService.getProductDetail(productId);
  }
}
