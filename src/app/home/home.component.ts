import { Component, effect, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { BookCardComponent } from '../components/book-card.component';

import { BookStore } from '../services/book.store';
import { ProductsResponse } from '../interfaces/products.interface';

@Component({
  selector: 'app-home',
  template: `
    <div class="w-full max-w-5xl mt-12 mx-auto px-3">
      <h1 class="text-2xl font-bold mb-4">NgRx Signal Store App</h1>

      <h2 class="text-1xl font-bold text-gray-300">Description: App that add favorites and this has a search engine     </h2>
      <p class="text-gray-300">Tools: Fakestoreapi, ngSignals, Computed, Store, Fetch APi, rxResource, rxMethod   </p>

      <hr class="my-6">
      <div class="grid grid-cols-2  lg:grid-cols-3 gap-4 mt-8">
 
        <!-- @for(book of booksToShow(); track book.id) { -->
        @for(product of bookStore.products(); track product.id) {
          <app-book-card [product]="product" (onFavorite)="favoriteBook($event)" />
        }

      </div>
    </div>
  `,
  imports: [BookCardComponent],
})
export default class HomeComponent {
  // booksService = inject(BooksService);
  bookStore = inject(BookStore);
  // productsServic = inject(BooksService)


  
  // constructor() {
  //   this.productsServic.getProducts().subscribe();
  // }
  
  // books = toSignal(this.booksService.getBooks(), { initialValue: [] });

  // constructor() {
  //   effect(() => {
  //     console.log('Books:', this.books());
  //   });
  // }

  // booksToShow = linkedSignal<Book[]>(() => this.books());

  favoriteBook(product: ProductsResponse) {
    // this.booksToShow.update((books) => {
    //   return books.filter((b) => b.id !== book.id);
    // });

    // this.booksService.favoritesBooks.update((books) => {
    //   return [...books, { ...book, isFavorite: true }];
    // });

    this.bookStore.addFavorite(product);
  }
}
