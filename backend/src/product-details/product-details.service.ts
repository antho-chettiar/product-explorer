import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductDetailsService {
  async getProductDetail(productId: string) {
    // Dummy data
    const dummyDetails = {
      1001: {
        description: 'A classic novel set in the 1920s.',
        specs: { pages: 180, publisher: 'Scribner', ISBN: '9780743273565' },
        ratings_avg: 4.5,
        reviews_count: 12,
        reviews: [
          { id: 1, author: 'Alice', rating: 5, text: 'Loved it!' },
          { id: 2, author: 'Bob', rating: 4, text: 'Great read.' },
        ],
        related: [1002, 1003],
      },
      1002: {
        description: 'A novel about racial injustice in the Deep South.',
        specs: { pages: 281, publisher: 'J.B. Lippincott & Co.', ISBN: '9780061120084' },
        ratings_avg: 4.7,
        reviews_count: 8,
        reviews: [
          { id: 3, author: 'Charlie', rating: 5, text: 'A masterpiece.' },
        ],
        related: [1001, 1003],
      },
    };

    return dummyDetails[productId] || null;
  }
}
