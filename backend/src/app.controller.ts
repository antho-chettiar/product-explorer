import { Controller, Get, Param } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  // ----------------------
  // Categories Route
  // ----------------------
  @Get('categories/:id')
  getCategories(@Param('id') id: string) {
    const allCategories: Record<string, any[]> = {
      "1": [
        { id: 101, title: "Classic Literature", slug: "classic-literature" },
        { id: 102, title: "Modern Fiction", slug: "modern-fiction" },
      ],
      "2": [
        { id: 201, title: "Physics", slug: "physics" },
        { id: 202, title: "World History", slug: "world-history" },
      ],
    };

    return allCategories[id] || [];
  }

  // ----------------------
  // Products Route
  // ----------------------
  @Get('products/:categoryId')
  getProducts(@Param('categoryId') categoryId: string) {
    const allProducts: Record<string, any[]> = {
      "101": [
        {
          id: 1,
          title: "Pride and Prejudice",
          author: "Jane Austen",
          price: "$12.99",
          image_url: "https://m.media-amazon.com/images/I/81t2CVWEsUL.jpg",
        },
        {
          id: 2,
          title: "Moby Dick",
          author: "Herman Melville",
          price: "$11.50",
          image_url: "https://m.media-amazon.com/images/I/81eB+7+CkUL.jpg",
        },
      ],
      "102": [
        {
          id: 3,
          title: "The Alchemist",
          author: "Paulo Coelho",
          price: "$10.00",
          image_url: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg",
        },
      ],
      "201": [
        {
          id: 4,
          title: "A Brief History of Time",
          author: "Stephen Hawking",
          price: "$15.75",
          image_url: "https://m.media-amazon.com/images/I/81t4Y0YlSUL.jpg",
        },
      ],
      "202": [
        {
          id: 5,
          title: "Guns, Germs, and Steel",
          author: "Jared Diamond",
          price: "$14.99",
          image_url: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg",
        },
      ],
    };

    return allProducts[categoryId] || [];
  }

    // ----------------------
  // Product Detail Route
  // ----------------------
  @Get('product/:id')
  getProductDetail(@Param('id') id: string) {
    const products: Record<string, any> = {
      "1": {
        id: 1,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: "$12.99",
        description:
          "A romantic novel of manners that depicts the genteel rural society of early 19th-century England.",
        image_url: "https://m.media-amazon.com/images/I/81t2CVWEsUL.jpg",
      },
      "2": {
        id: 2,
        title: "Moby Dick",
        author: "Herman Melville",
        price: "$11.50",
        description:
          "An epic tale of the voyage of the whaling ship Pequod and its captain Ahab's obsessive quest to kill the white whale.",
        image_url: "https://m.media-amazon.com/images/I/81eB+7+CkUL.jpg",
      },
      "3": {
        id: 3,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: "$10.00",
        description:
          "A philosophical book about a young shepherd named Santiago who dreams of finding a treasure in Egypt.",
        image_url: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg",
      },
    };

    return products[id] || { error: "Product not found" };
  }
}
