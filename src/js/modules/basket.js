export class Basket {
  constructor() {
    this.items = this.loadFromStorage();
    this.updateBadge();
  }

  addItem(book) {
    const existingItem = this.items.find(item => item.id === book.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        ...book,
        quantity: 1
      });
    }
    
    this.saveToStorage();
    this.updateBadge();
  }

  removeItem(bookId) {
    this.items = this.items.filter(item => item.id !== bookId);
    this.saveToStorage();
    this.updateBadge();
  }

  getItem(bookId) {
    return this.items.find(item => item.id === bookId);
  }

  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  updateBadge() {
    const badge = document.querySelector('.header__basket-badge');
    const totalItems = this.getTotalItems();
    
    if (badge) {
      if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none';
      }
    }
  }

  saveToStorage() {
    localStorage.setItem('bookstore-basket', JSON.stringify(this.items));
  }

  loadFromStorage() {
    const stored = localStorage.getItem('bookstore-basket');
    return stored ? JSON.parse(stored) : [];
  }

  clear() {
    this.items = [];
    this.saveToStorage();
    this.updateBadge();
  }
}