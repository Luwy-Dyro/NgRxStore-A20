import {patchState, signalStore, withComputed, withHooks, withMethods, withState, } from '@ngrx/signals';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {Book} from '../interfaces/book.interface'
import { catchError, of, pipe, switchMap, tap } from 'rxjs';
import { BooksService } from './books.service';
import { computed, inject } from '@angular/core';
import { ProductsResponse } from '../interfaces/products.interface';


type ProductState = {
    products: ProductsResponse[];
    query: string;
    favorites: ProductsResponse[]
}

const initialState: ProductState = {
    products: [],
    query: '',
    favorites: []
}

export const BookStore = signalStore(

    {providedIn : 'root'},

    withState(initialState), 

    withComputed( ({query, products, favorites}) => ({

        booksToShow: computed(() => {
            const filter = query();
            const products = favorites();

            if (!filter) {
            return products;
            }

            return products.filter((product) => {
            return product.title.toLowerCase().includes(filter.toLowerCase());
            })

        }),

      

    }) ),

    withComputed(({ favorites }) => ({
     favoritesCount: computed(() => favorites().length)
    })),


    withMethods( (store, booksService = inject(BooksService)) => ({
        loadBooks: rxMethod<void>(
            pipe(
                switchMap( () => booksService.getProducts().pipe(
                    tap( (products:ProductsResponse[]) => {
                        patchState(store, {products})
                    } ),
                    catchError( (error) => { 
                        return of([])
                    } )
                ) )
            )
        ),


        addFavorite: (product: ProductsResponse) => {

            const newBooks = store.products().filter((b) => b.id !== product.id);

            patchState (store, {products: newBooks})
            patchState(store, (state) => ({
                favorites: [...state.favorites, {...product, isFavorite: true}]
            }));

            // console.log(store.favorites());
            
        },


        setQuery: ( query: string) => patchState (
            store, {query}
        )
    })),


    withHooks({
        onInit: (store) => {
            store.loadBooks()
        }
    })
)