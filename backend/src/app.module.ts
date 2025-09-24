import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { NavigationsModule } from './navigations/navigations.module';
import { CategoriesModule } from './categories/categories.module';
import { CartModule } from './cart/cart.module';

@Module({
  imports: [ProductsModule, NavigationsModule, CartModule, CategoriesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
