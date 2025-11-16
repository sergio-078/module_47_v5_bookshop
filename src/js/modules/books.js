import { createStarRating, formatPrice, truncateText } from '../utils/helpers.js';

export class BooksManager {
  constructor(containerSelector, api, cart) {
    this.container = document.querySelector(containerSelector);
    this.api = api;
    this.cart = cart;
    this.books = [];
    this.isLoading = false;
    this.hasMore = true;

    this.loadMoreButton = document.getElementById('loadMore');
    this.init();
  }

  init() {
    this.loadMoreButton?.addEventListener('click', () => this.loadMore());
    this.loadBooks();
  }

  async loadBooks(category = null) {
    if (category) {
      this.api.setCategory(category);
    }

    this.books = [];
    this.hasMore = true;
    this.container.innerHTML = '';
    this.updateLoadMoreButton();

    await this.loadMore();
  }

  async loadMore() {
    if (this.isLoading || !this.hasMore) return;

    this.isLoading = true;
    this.updateLoadMoreButton();

    const startIndex = this.api.getNextPage();
    const newBooks = await this.api.fetchBooks(this.api.currentCategory, startIndex);

    this.books.push(...newBooks);
    this.renderBooks(newBooks);

    this.hasMore = newBooks.length === this.api.maxResults;
    this.isLoading = false;
    this.updateLoadMoreButton();
  }

  renderBooks(books) {
    const fragment = document.createDocumentFragment();

    books.forEach(book => {
      const bookElement = this.createBookElement(book);
      fragment.appendChild(bookElement);
    });

    this.container.appendChild(fragment);
  }

createBookElement(book) {
  const bookCard = document.createElement('article');
  const hasRating = book.rating && book.rating > 0;
  const hasPrice = book.price && book.price > 0;
  
  bookCard.className = `book-card ${!hasRating ? 'book-card--no-rating' : ''} ${!hasPrice ? 'book-card--no-price' : ''}`;
  
  const stars = hasRating ? createStarRating(book.rating) : [];
  const starElements = stars.map(star => 
    `<span class="book-card__star ${star === '★' ? '' : 'book-card__star--empty'}">${star}</span>`
  ).join('');

  bookCard.innerHTML = `
    <div class="book-card__image-container">
      <img src="${book.thumbnail}" alt="${book.title}" class="book-card__image" onerror="this.src='./assets/images/placeholder-book.jpg'">
    </div>
    <div class="book-card__content">
      <div class="book-card__author">${book.authors.join(', ')}</div>
      <h3 class="book-card__title">${book.title}</h3>
      ${hasRating ? `
        <div class="book-card__rating">
          <div class="book-card__stars">${starElements}</div>
          <div class="book-card__reviews">(${book.ratingsCount})</div>
        </div>
      ` : ''}
      <div class="book-card__description">${truncateText(book.description, 120)}</div>
      ${hasPrice ? `<div class="book-card__price">${formatPrice(book.price, book.currency)}</div>` : ''}
      <button class="book-card__button ${this.cart.getItem(book.id) ? 'book-card__button--in-cart' : ''}" 
              data-book-id="${book.id}">
        ${this.cart.getItem(book.id) ? 'IN THE CART' : 'BUY NOW'}
      </button>
    </div>
  `;

  const button = bookCard.querySelector('.book-card__button');
  button.addEventListener('click', () => this.toggleCart(book, button));

  return bookCard;
}

  toggleCart(book, button) {
    if (this.cart.getItem(book.id)) {
      this.cart.removeItem(book.id);
      button.textContent = 'BUY NOW';
      button.classList.remove('book-card__button--in-cart');
    } else {
      this.cart.addItem(book);
      button.textContent = 'IN THE CART';
      button.classList.add('book-card__button--in-cart');
    }
  }

  updateLoadMoreButton() {
    if (!this.loadMoreButton) return;

    if (this.isLoading) {
      this.loadMoreButton.textContent = 'LOADING...';
      this.loadMoreButton.disabled = true;
    } else if (!this.hasMore) {
      this.loadMoreButton.textContent = 'NO MORE BOOKS';
      this.loadMoreButton.disabled = true;
    } else {
      this.loadMoreButton.textContent = 'LOAD MORE';
      this.loadMoreButton.disabled = false;
    }
  }

  clear() {
    this.books = [];
    this.container.innerHTML = '';
    this.hasMore = true;
    this.updateLoadMoreButton();
  }
}