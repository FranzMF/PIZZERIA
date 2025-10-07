import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'pizzas' | 'bebidas' | 'postres' | 'entradas' | 'especialidades';
  image: string;
  ingredients?: string[];
  sizes?: {
    personal?: number;
    mediana?: number;
    familiar?: number;
  };
  available: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {
  
  // ========== FILTROS Y BÚSQUEDA ==========
  searchTerm: string = '';
  selectedCategory: string = 'all';
  sortBy: string = 'name';
  showOnlyAvailable: boolean = true;
  showOnlyVegetarian: boolean = false;

  // ========== CARRITO DE COMPRAS ==========
  cart: { item: MenuItem, quantity: number, selectedSize?: string }[] = [];
  showCart: boolean = false;
  selectedSize: string = 'mediana';

  // ========== CATEGORÍAS DEL MENÚ ==========
  categories: MenuCategory[] = [
    { id: 'all', name: 'Todo el Menú', icon: '🍕' },
    { id: 'pizzas', name: 'Pizzas', icon: '🍕' },
    { id: 'especialidades', name: 'Especialidades', icon: '🌟' },
    { id: 'entradas', name: 'Entradas', icon: '🍴' },
    { id: 'bebidas', name: 'Bebidas', icon: '🥤' },
    { id: 'postres', name: 'Postres', icon: '🍰' }
  ];

  // ========== MENÚ COMPLETO ==========
  menuItems: MenuItem[] = [
    // PIZZAS TRADICIONALES
    {
      id: 1,
      name: 'Pizza Margherita',
      description: 'La clásica pizza italiana con salsa de tomate, mozzarella fresca y albahaca',
      price: 12.99,
      category: 'pizzas',
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop',
      ingredients: ['salsa de tomate', 'mozzarella fresca', 'albahaca', 'aceite de oliva'],
      sizes: {
        personal: 8.99,
        mediana: 12.99,
        familiar: 16.99
      },
      available: true,
      vegetarian: true,
      popular: true
    },
    {
      id: 2,
      name: 'Pizza Pepperoni',
      description: 'Pizza con pepperoni, queso mozzarella y salsa de tomate',
      price: 14.99,
      category: 'pizzas',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',
      ingredients: ['salsa de tomate', 'mozzarella', 'pepperoni'],
      sizes: {
        personal: 10.99,
        mediana: 14.99,
        familiar: 18.99
      },
      available: true,
      popular: true
    },
    {
      id: 3,
      name: 'Pizza Hawaiana',
      description: 'Combinación única de jamón y piña sobre base de queso mozzarella',
      price: 15.99,
      category: 'pizzas',
      image: 'https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?w=400&h=300&fit=crop',
      ingredients: ['salsa de tomate', 'mozzarella', 'jamón', 'piña'],
      sizes: {
        personal: 11.99,
        mediana: 15.99,
        familiar: 19.99
      },
      available: true
    },

    // ESPECIALIDADES
    {
      id: 4,
      name: 'Pizza Cuatro Quesos',
      description: 'Mezcla exquisita de mozzarella, gorgonzola, parmesano y fontina',
      price: 17.99,
      category: 'especialidades',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
      ingredients: ['mozzarella', 'gorgonzola', 'parmesano', 'fontina', 'salsa blanca'],
      sizes: {
        personal: 13.99,
        mediana: 17.99,
        familiar: 21.99
      },
      available: true,
      vegetarian: true
    },
    {
      id: 5,
      name: 'Pizza Diavola',
      description: 'Para los amantes del picante con salami picante y chiles',
      price: 16.99,
      category: 'especialidades',
      image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&h=300&fit=crop',
      ingredients: ['salsa de tomate', 'mozzarella', 'salami picante', 'chiles', 'aceitunas'],
      sizes: {
        personal: 12.99,
        mediana: 16.99,
        familiar: 20.99
      },
      available: true,
      spicy: true
    },

    // ENTRADAS
    {
      id: 6,
      name: 'Pan de Ajo',
      description: 'Pan fresco horneado con ajo, mantequilla y perejil',
      price: 6.99,
      category: 'entradas',
      image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=300&fit=crop',
      ingredients: ['pan artesanal', 'ajo', 'mantequilla', 'perejil'],
      available: true,
      vegetarian: true
    },
    {
      id: 7,
      name: 'Alitas BBQ',
      description: 'Alitas de pollo crujientes bañadas en salsa barbacoa',
      price: 9.99,
      category: 'entradas',
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop',
      ingredients: ['alitas de pollo', 'salsa barbacoa', 'apio', 'salsa ranch'],
      available: true
    },

    // BEBIDAS
    {
      id: 8,
      name: 'Coca-Cola',
      description: 'Refresco de cola 500ml',
      price: 2.99,
      category: 'bebidas',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop',
      available: true
    },
    {
      id: 9,
      name: 'Limonada Natural',
      description: 'Limonada fresca hecha con limones naturales',
      price: 3.99,
      category: 'bebidas',
      image: 'https://images.unsplash.com/photo-1523371683702-309cffa2f6c3?w=400&h=300&fit=crop',
      available: true,
      vegetarian: true
    },

    // POSTRES
    {
      id: 10,
      name: 'Tiramisú',
      description: 'Postre italiano clásico con café y cacao',
      price: 5.99,
      category: 'postres',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
      available: true,
      vegetarian: true
    },
    {
      id: 11,
      name: 'Brownie con Helado',
      description: 'Brownie de chocolate caliente con bola de helado de vainilla',
      price: 6.99,
      category: 'postres',
      image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=300&fit=crop',
      available: true,
      vegetarian: true
    }
  ];

  // ========== MÉTODOS FILTRADOS ==========
  get filteredItems(): MenuItem[] {
    return this.menuItems
      .filter(item => {
        const matchesSearch = !this.searchTerm || 
          item.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          item.ingredients?.some(ing => ing.toLowerCase().includes(this.searchTerm.toLowerCase()));

        const matchesCategory = this.selectedCategory === 'all' || item.category === this.selectedCategory;
        const matchesAvailability = !this.showOnlyAvailable || item.available;
        const matchesVegetarian = !this.showOnlyVegetarian || item.vegetarian;

        return matchesSearch && matchesCategory && matchesAvailability && matchesVegetarian;
      })
      .sort((a, b) => {
        switch (this.sortBy) {
          case 'price':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'name':
            return a.name.localeCompare(b.name);
          default:
            return a.id - b.id;
        }
      });
  }

  // ========== MÉTODOS DEL CARRITO ==========
  addToCart(item: MenuItem, size?: string) {
    const existingItem = this.cart.find(cartItem => 
      cartItem.item.id === item.id && cartItem.selectedSize === size
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({
        item: item,
        quantity: 1,
        selectedSize: size
      });
    }
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  updateQuantity(index: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(index);
    } else {
      this.cart[index].quantity = quantity;
    }
  }

  get cartTotal(): number {
    return this.cart.reduce((total, cartItem) => {
      let price = cartItem.item.price;
      
      if (cartItem.selectedSize && cartItem.item.sizes) {
        const sizePrice = cartItem.item.sizes[cartItem.selectedSize as keyof typeof cartItem.item.sizes];
        if (sizePrice) {
          price = sizePrice;
        }
      }
      
      return total + (price * cartItem.quantity);
    }, 0);
  }

  get cartItemCount(): number {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  clearCart() {
    this.cart = [];
  }

  checkout() {
    if (this.cart.length === 0) return;
    
    alert(`¡Pedido realizado! Total: $${this.cartTotal.toFixed(2)}\nGracias por tu compra.`);
    this.clearCart();
    this.showCart = false;
  }

  // ========== MÉTODOS DE UTILIDAD ==========
  getPriceWithSize(item: MenuItem, size: string): number {
    if (item.sizes && item.sizes[size as keyof typeof item.sizes]) {
      return item.sizes[size as keyof typeof item.sizes] as number;
    }
    return item.price;
  }

  hasSizes(item: MenuItem): boolean {
    return !!item.sizes && Object.keys(item.sizes).length > 0;
  }

  getAvailableSizes(item: MenuItem): string[] {
    if (!item.sizes) return [];
    return Object.keys(item.sizes);
  }

  ngOnInit() {
    console.log('Menú de pizzería cargado');
  }
}