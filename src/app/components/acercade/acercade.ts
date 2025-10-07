import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './acercade.html',
  styleUrls: ['./acercade.css']
})
export class AboutComponent {
  
  pizzeriaInfo = {
    name: 'Pizzería Don Vito',
    founded: 1985,
    slogan: 'Sabores que enamoran desde 1985',
    description: 'Más de 35 años sirviendo la auténtica pizza napolitana con ingredientes importados de Italia y recetas familiares secretas.',
    mission: 'Llevar el auténtico sabor de Italia a cada hogar, manteniendo la tradición y calidad que nos caracteriza.',
    values: [
      'Calidad premium en ingredientes',
      'Tradición familiar',
      'Servicio excepcional',
      'Innovación constante'
    ],
    specialties: [
      'Pizza Napolitana auténtica',
      'Pasta fresca artesanal',
      'Postres caseros italianos',
      'Vinos importados de Italia'
    ],
    team: [
      {
        name: 'Vito Corleone',
        role: 'Fundador & Chef Principal',
        description: 'Con más de 40 años de experiencia en la cocina italiana'
      },
      {
        name: 'Maria Rossi',
        role: 'Pastelera',
        description: 'Especialista en postres tradicionales italianos'
      }
    ]
  };
}