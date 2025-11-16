const API_KEY = 'AIzaSyDDMWShk05PjOAVeqy1DIBiW2sD9b01AaA';
const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

const categoryQueries = {
  'Architecture': 'subject:Architecture',
  'Art&Fashion': 'subject:Art',
  'Biography': 'subject:Biography',
  'Business': 'subject:Business',
  'Crafts&Hobbies': 'subject:Crafts',
  'Drama': 'subject:Drama',
  'Fiction': 'subject:Fiction',
  'Food&Drink': 'subject:Cooking',
  'Health&Wellbeing': 'subject:Health',
  'History&Politics': 'subject:History',
  'Humor': 'subject:Humor',
  'Poetry': 'subject:Poetry',
  'Psychology': 'subject:Psychology',
  'Science': 'subject:Science',
  'Technology': 'subject:Technology',
  'Travel&Maps': 'subject:Travel',
  "Children's": 'subject:Children',
  'Education': 'subject:Education',
  'Film, TV & Drama': 'subject:Drama'
};

export class BooksAPI {
  constructor() {
    this.currentCategory = 'Business';
    this.startIndex = 0;
    this.maxResults = 6;
  }

  async fetchBooks(category = this.currentCategory, startIndex = 0) {
    const query = categoryQueries[category] || categoryQueries['Business'];
    
    const url = new URL(BASE_URL);
    url.searchParams.append('q', query);
    if (API_KEY && API_KEY !== 'YOUR_API_KEY_HERE') {
      url.searchParams.append('key', API_KEY);
    }
    url.searchParams.append('printType', 'books');
    url.searchParams.append('startIndex', startIndex);
    url.searchParams.append('maxResults', this.maxResults);
    url.searchParams.append('langRestrict', 'en');

    try {
      console.log('Fetching books from:', url.toString());
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return this.transformBooksData(data.items || []);
    } catch (error) {
      console.error('Error fetching books:', error);
      return [];
    }
  }

  transformBooksData(books) {
    return books.map(book => ({
      id: book.id,
      title: book.volumeInfo?.title || 'No title',
      authors: book.volumeInfo?.authors || ['Unknown author'],
      description: book.volumeInfo?.description || 'No description available',
      thumbnail: book.volumeInfo?.imageLinks?.thumbnail || './assets/images/placeholder-book.jpg',
      rating: book.volumeInfo?.averageRating || null,
      ratingsCount: book.volumeInfo?.ratingsCount || 0,
      price: book.saleInfo?.retailPrice?.amount || null,
      currency: book.saleInfo?.retailPrice?.currencyCode || 'USD'
    }));
  }

  setCategory(category) {
    this.currentCategory = category;
    this.startIndex = 0;
  }

  resetPagination() {
    this.startIndex = 0;
  }

  getNextPage() {
    const currentStart = this.startIndex;
    this.startIndex += this.maxResults;
    return currentStart;
  }
}