import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoriesService {
  getCategories(navId: string) {
    const dummyCategories = {
      1: [
        { id: 101, title: 'Fiction', slug: 'fiction' },
        { id: 102, title: 'Non-Fiction', slug: 'non-fiction' },
      ],
      2: [
        { id: 201, title: 'Science', slug: 'science' },
        { id: 202, title: 'History', slug: 'history' },
      ],
      3: [
        { id: 301, title: 'Picture Books', slug: 'picture-books' },
        { id: 302, title: 'Educational', slug: 'educational' },
      ],
    };

    return dummyCategories[navId] || [];
  }
}
