import { Component, input, output } from '@angular/core';
import { Book } from '../interfaces/book.interface';
import { ProductsResponse } from '../interfaces/products.interface';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-book-card',
  templateUrl: './book-card.html',
  imports:[SlicePipe]
})
export class BookCardComponent {
  product = input.required<ProductsResponse>();

  onFavorite = output<ProductsResponse>();

  clickButton() {
    this.onFavorite.emit(this.product());
  }
}
