import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
    private products = [
      { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 10, image_url: '/gatsby.jpg', categoryId: 1 },
      { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', price: 15, image_url: '/sapiens.jpg', categoryId: 1 },
      { id: 3, title: 'A Brief History of Time', author: 'Stephen Hawking', price: 20, image_url: '/history.jpg', categoryId: 2 },
      { id: 4, title: 'Guns, Germs, and Steel', author: 'Jared Diamond', price: 18, image_url: '/guns.jpg', categoryId: 2 },
    ];
  getProducts(categoryId: string) {
    const dummyProducts = {
      1: [
        {
          id: 1,
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          price: '$10.99',
          image_url: 'https://via.placeholder.com/150x200?text=The+Great+Gatsby',
        },
        {
          id: 2,
          title: 'Sapiens',
          author: 'Yuval Noah Harari',
          price: '$12.99',
          image_url: 'https://via.placeholder.com/150x200?text=Sapiens',
        },
      ],
      2: [
        {
          id: 3,
          title: 'Brief History of Time',
          author: 'Stephen Hawking',
          price: '$15.00',
          image_url: 'https://via.placeholder.com/150x200?text=Brief+History+of+Time',
        },
        {
          id: 4,
          title: 'Guns, Germs, and Steel',
          author: 'Jared Diamond',
          price: '$14.00',
          image_url: 'https://via.placeholder.com/150x200?text=Guns+Germs+Steel',
        },
      ],
    };

    return dummyProducts[categoryId] || [];
  }

    getProduct(productId: string) {
      const allProducts = [
      {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        price: '$10.99',
        image_url: 'https://via.placeholder.com/150x200?text=The+Great+Gatsby',
      },
      {
        id: 2,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        price: '$12.99',
        image_url: 'https://via.placeholder.com/150x200?text=Sapiens',
      },
      {
        id: 3,
        title: 'Brief History of Time',
        author: 'Stephen Hawking',
        price: '$15.00',
        image_url: 'https://via.placeholder.com/150x200?text=Brief+History+of+Time',
      },
      {
          id: 4,
          title: 'Guns, Germs, and Steel',
          author: 'Jared Diamond',
          price: '$14.00',
          image_url: 'https://via.placeholder.com/150x200?text=Guns+Germs+Steel',
        },
        ];
    
        return allProducts.find((p) => p.id === Number(productId));
    }
    searchProducts(query: string) {
        const q = query.toLowerCase();
        return this.products.filter(
            (p) =>
            p.title.toLowerCase().includes(q) ||
            p.author.toLowerCase().includes(q)
        );
    }
}




