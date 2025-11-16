import '../styles/main.scss';

import { BooksAPI } from './modules/api.js';
import { Basket } from './modules/basket.js';
import { Slider } from './modules/slider.js';
import { Categories } from './modules/categories.js';
import { BooksManager } from './modules/books.js';

class BookstoreApp {
  constructor() {
    this.api = new BooksAPI();
    this.basket = new Basket();
    this.slider = null;
    this.categories = null;
    this.booksManager = null;
    
    this.init();
  }

  init() {
    this.slider = new Slider('.slider');

    this.categories = new Categories('.categories__list', (category) => {
      this.booksManager.loadBooks(category);
    });

    this.booksManager = new BooksManager('#booksGrid', this.api, this.basket);

    console.log('Bookstore app initialized');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new BookstoreApp();
});