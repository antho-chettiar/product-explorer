import { Controller, Get, Param } from '@nestjs/common';
import { ProductsService } from './products.service';


@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}
    @Get('detail/:productId')
    getProductDetail(@Param('productId') productId: string) {
        const allProducts = [
            { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: '$10', image_url: 'https://placehold.co/200x300' },
            { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', price: '$12', image_url: 'https://placehold.co/200x300' },
            { id: 3, title: 'Brief History of Time', author: 'Stephen Hawking', price: '$15', image_url: 'https://placehold.co/200x300' },
            { id: 4, title: 'World History', author: 'Author X', price: '$9', image_url: 'https://placehold.co/200x300' },
        ];
        
        return allProducts.find(p => p.id === Number(productId));
    }
    
    @Get('category/:categoryId')
    getProducts(@Param('categoryId') categoryId: string) {
        const dummyProducts = {
            1: [
                { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: '$10', image_url: 'https://placehold.co/200x300' },
                { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', price: '$12', image_url: 'https://placehold.co/200x300' },
            ],
            2: [
                { id: 3, title: 'Brief History of Time', author: 'Stephen Hawking', price: '$15', image_url: 'https://placehold.co/200x300' },
                { id: 4, title: 'World History', author: 'Author X', price: '$9', image_url: 'https://placehold.co/200x300' },
            ],
        };
        
        return dummyProducts[categoryId] || [];
    }
    
    @Get('search/:query')
    searchProducts(@Param('query') query: string) {
      return this.productsService.searchProducts(query);
    }
//   @Get('search/:query')
//    searchProducts(@Param('query') query: string) {
//      const allProducts = [
//      { id: 1, title: 'Gatsby', author: 'F. Scott Fitzgerald', price: '$10', image_url: '', categoryId: 1 },
//      { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', price: '$15', image_url: '', categoryId: 1 },
//      { id: 3, title: 'History Book', author: 'John Doe', price: '$12', image_url: '', categoryId: 2 },
//      { id: 4, title: 'Science Book', author: 'Jane Doe', price: '$14', image_url: '', categoryId: 2 },
//     ];
//     return allProducts.filter((p) =>
//         p.title.toLowerCase().includes(query.toLowerCase())
// );
// }

}


