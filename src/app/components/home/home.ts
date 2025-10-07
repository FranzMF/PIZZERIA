import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CarouselSlide {
  image: string;
  title?: string;
  description?: string;
  link?: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class CarouselComponent implements OnInit, OnDestroy {
  
  // ========== CONFIGURACIÓN DEL CARRUSEL ==========
  @Input() slides: CarouselSlide[] = [];
  @Input() autoPlay: boolean = true;
  @Input() autoPlayInterval: number = 5000;
  @Input() showControls: boolean = true;
  @Input() showIndicators: boolean = true;

  // ========== SLIDES POR DEFECTO (EJEMPLOS) ==========
  private defaultSlides: CarouselSlide[] = [
    {
      image: 'assets/slide1.jpg',
      title: 'Bienvenido a Nuestra Plataforma',
      description: 'Descubre todos nuestros servicios y productos exclusivos',
      link: '/servicios'
    },
    {
      image: 'assets/slide2.jpg',
      title: 'Ofertas Especiales',
      description: 'Aprovecha nuestros descuentos de temporada',
      link: '/ofertas'
    },
    {
      image: 'assets/slide3.jpg',
      title: 'Nueva Colección 2024',
      description: 'Explora los últimos lanzamientos',
      link: '/nuevos'
    },
    {
      image: 'assets/diavola.jpg',
      title: 'Envío Gratis',
      description: 'En compras superiores a $50',
      link: '/envio'
    }
  ];

  currentSlide = 0;
  private autoPlayTimer: any;

  // ========== MÉTODOS DEL CICLO DE VIDA ==========
  ngOnInit() {
    // Si no se proporcionan slides, usar los por defecto
    if (this.slides.length === 0) {
      this.slides = [...this.defaultSlides];
    }

    if (this.autoPlay && this.slides.length > 1) {
      this.startAutoPlay();
    }
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  // ========== MÉTODOS DE NAVEGACIÓN ==========
  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.restartAutoPlay();
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 
      ? this.slides.length - 1 
      : this.currentSlide - 1;
    this.restartAutoPlay();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.restartAutoPlay();
  }

  // ========== MÉTODOS DE AUTOPLAY ==========
  private startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayTimer = setInterval(() => {
      this.nextSlide();
    }, this.autoPlayInterval);
  }

  private stopAutoPlay() {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
    }
  }

  private restartAutoPlay() {
    if (this.autoPlay) {
      this.startAutoPlay();
    }
  }

  // ========== MÉTODOS PARA INTERACCIÓN CON EL MOUSE ==========
  onMouseEnter() {
    if (this.autoPlay) {
      this.stopAutoPlay();
    }
  }

  onMouseLeave() {
    if (this.autoPlay) {
      this.startAutoPlay();
    }
  }

  // ========== MÉTODOS PÚBLICOS PARA AGREGAR/REMOVER SLIDES ==========
  
  /**
   * Agrega un nuevo slide al carrusel
   */
  addSlide(slide: CarouselSlide) {
    this.slides.push(slide);
    this.restartAutoPlay();
  }

  /**
   * Agrega múltiples slides al carrusel
   */
  addSlides(newSlides: CarouselSlide[]) {
    this.slides.push(...newSlides);
    this.restartAutoPlay();
  }

  /**
   * Remueve un slide por índice
   */
  removeSlide(index: number) {
    if (index >= 0 && index < this.slides.length) {
      this.slides.splice(index, 1);
      
      // Ajustar el slide actual si es necesario
      if (this.currentSlide >= this.slides.length) {
        this.currentSlide = Math.max(0, this.slides.length - 1);
      }
      
      this.restartAutoPlay();
    }
  }

  /**
   * Reemplaza todos los slides
   */
  setSlides(newSlides: CarouselSlide[]) {
    this.slides = [...newSlides];
    this.currentSlide = 0;
    this.restartAutoPlay();
  }

  /**
   * Agrega imágenes locales desde la carpeta assets
   */
  addLocalImages(imagePaths: string[], titles?: string[], descriptions?: string[]) {
    const newSlides: CarouselSlide[] = imagePaths.map((path, index) => ({
      image: `assets/images/${path}`,
      title: titles?.[index] || `Slide ${this.slides.length + index + 1}`,
      description: descriptions?.[index] || ''
    }));

    this.addSlides(newSlides);
  }

  /**
   * Agrega imágenes desde URLs externas
   */
  addExternalImages(urls: string[], titles?: string[], descriptions?: string[]) {
    const newSlides: CarouselSlide[] = urls.map((url, index) => ({
      image: url,
      title: titles?.[index] || `Slide ${this.slides.length + index + 1}`,
      description: descriptions?.[index] || ''
    }));

    this.addSlides(newSlides);
  }

  // ========== MÉTODOS DE UTILIDAD ==========
  
  /**
   * Obtiene el slide actual
   */
  getCurrentSlide(): CarouselSlide {
    return this.slides[this.currentSlide];
  }

  /**
   * Obtiene el número total de slides
   */
  getTotalSlides(): number {
    return this.slides.length;
  }

  /**
   * Reinicia el carrusel al primer slide
   */
  reset() {
    this.currentSlide = 0;
    this.restartAutoPlay();
  }

  /**
   * Verifica si el carrusel está en el primer slide
   */
  isFirstSlide(): boolean {
    return this.currentSlide === 0;
  }

  /**
   * Verifica si el carrusel está en el último slide
   */
  isLastSlide(): boolean {
    return this.currentSlide === this.slides.length - 1;
  }
}