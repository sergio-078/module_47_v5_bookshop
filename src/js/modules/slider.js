export class Slider {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.track = this.container?.querySelector('.slider__track');
    this.slides = this.container?.querySelectorAll('.slider__slide');
    this.dots = this.container?.querySelectorAll('.slider__dot');
    this.currentSlide = 0;
    this.slideCount = this.slides?.length || 0;
    this.interval = null;
    
    this.init();
  }

  init() {
    if (this.slideCount === 0) {
      console.error('No slides found');
      return;
    }

    console.log('Slider initialized with', this.slideCount, 'slides');
    this.startAutoSlide();
    this.addEventListeners();
  }

  goToSlide(index) {
    if (index < 0 || index >= this.slideCount) return;
    
    this.currentSlide = index;
    this.updateSlider();
    console.log('Go to slide:', index);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slideCount;
    this.updateSlider();
  }

  updateSlider() {
    if (this.track) {
      this.track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
    }

    this.slides?.forEach((slide, index) => {
      slide.classList.toggle('slider__slide--active', index === this.currentSlide);
    });

    this.dots?.forEach((dot, index) => {
      dot.classList.toggle('slider__dot--active', index === this.currentSlide);
    });
  }

  startAutoSlide() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoSlide() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  addEventListeners() {
    // Обработчики для точек
    this.dots?.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        console.log('Dot clicked:', index);
        this.stopAutoSlide();
        this.goToSlide(index);
        this.startAutoSlide();
      });
    });

    // Пауза при наведении
    this.container?.addEventListener('mouseenter', () => this.stopAutoSlide());
    this.container?.addEventListener('mouseleave', () => this.startAutoSlide());
  }

  destroy() {
    this.stopAutoSlide();
  }
}