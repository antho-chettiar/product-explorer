import { Controller, Get } from '@nestjs/common';

@Controller('navigations')
export class NavigationsController {
  @Get()
  getNavigations() {
    return [
      { id: 1, title: 'Books', slug: 'books' },
      { id: 2, title: 'Categories', slug: 'categories' },
      { id: 3, title: 'Children’s Books', slug: 'childrens-books' },
    ];
  }
}
