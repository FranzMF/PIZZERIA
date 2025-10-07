import { Component } from '@angular/core';

@Component({
  selector: 'app-opciones',
  templateUrl: './opciones.html',
  styleUrls: ['./opciones.css']
})
export class OpcionesComponent {
  pizzas = [
    {
      nombre: 'Pizza Margarita',
      descripcion: 'Salsa de tomate, mozzarella fresca y albahaca.',
      precio: 9.99,
      imagen: 'assets/slide1.jpg'
    },
    {
      nombre: 'Pizza Pepperoni',
      descripcion: 'Clásica pizza con pepperoni y extra queso.',
      precio: 11.50,
      imagen: 'assets/slide2.jpg'
    },
    {
      nombre: 'Pizza Hawaiana',
      descripcion: 'Piña, jamón y mozzarella en una base crujiente.',
      precio: 10.50,
      imagen: 'assets/slide3.jpg'
    }
  ];

  agregarAlCarrito(pizza: any) {
    console.log(`✅ ${pizza.nombre} agregada al carrito.`);
    alert(`${pizza.nombre} ha sido agregada al carrito 🍕`);
  }
}
