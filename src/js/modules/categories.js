export class Categories {
  constructor(containerSelector, onCategoryChange) {
    this.container = document.querySelector(containerSelector);
    this.onCategoryChange = onCategoryChange;
    this.activeCategory = 'Business';
    
    this.init();
  }

  init() {
    this.container?.addEventListener('click', (e) => {
      const button = e.target.closest('.categories__button');
      if (!button) return;

      const listItem = button.closest('.categories__item');
      const category = listItem.dataset.category;

      this.setActiveCategory(category);
      this.onCategoryChange(category);
    });
  }

  setActiveCategory(category) {
    this.container?.querySelectorAll('.categories__item').forEach(item => {
      item.classList.remove('categories__item--active');
    });

    const activeItem = this.container?.querySelector(`[data-category="${category}"]`);
    activeItem?.classList.add('categories__item--active');

    this.activeCategory = category;
  }

  getActiveCategory() {
    return this.activeCategory;
  }
}