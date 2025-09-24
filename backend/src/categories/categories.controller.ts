import { Controller, Get, Param } from '@nestjs/common';
import { CategoriesService } from './categories.service';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get(':navId')
  getCategories(@Param('navId') navId: string) {
    return this.categoriesService.getCategories(navId);
  }
}
