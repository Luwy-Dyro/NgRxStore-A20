import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookStore } from '../../services/book.store';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

    bookStore = inject(BookStore);

    
    
}
