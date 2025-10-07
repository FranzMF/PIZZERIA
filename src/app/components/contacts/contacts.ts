import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacts.html',
  styleUrls: ['./contacts.css']
})
export class ContactComponent {
  
  // ========== INFORMACIÓN DE LA PIZZERÍA ==========
  pizzeriaInfo = {
    name: 'Pizzería Don Vito',
    slogan: 'Auténtica pizza italiana desde 1985',
    description: 'En Don Vito mantenemos la tradición familiar de la auténtica pizza napolitana. Usamos ingredientes importados de Italia y recetas secretas transmitidas por generaciones.',
    address: 'Av. Italia 1234, Centro Histórico',
    city: 'COCHABAMBA, BOLIVIA',
    phones: ['+52 55 1234 5678', '+52 55 8765 4321'],
    email: 'contacto@donvito.com',
    whatsapp: '+525512345678',
    hours: [
      { day: 'Lunes - Jueves', hours: '11:00 AM - 10:00 PM' },
      { day: 'Viernes - Sábado', hours: '11:00 AM - 11:00 PM' },
      { day: 'Domingo', hours: '12:00 PM - 9:00 PM' }
    ],
    specialHours: 'Cerramos los días festivos principales',
    features: [
      '🍕 Pizza artesanal napolitana',
      '🚚 Delivery gratuito en zona centro',
      '🎉 Fiestas y eventos especiales',
      '🍷 Cava de vinos italianos',
      '👨‍🍳 Chef certificado de Nápoles',
      '🌱 Opciones vegetarianas y veganas'
    ],
    socialMedia: [
      { name: 'Facebook', icon: '📘', url: 'https://facebook.com/donvitopizzeria', handle: '@donvitopizzeria' },
      { name: 'Instagram', icon: '📷', url: 'https://instagram.com/donvitopizzeria', handle: '@donvito_pizza' },
      { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/donvitopizza', handle: '@DonVitoPizza' },
      { name: 'TikTok', icon: '🎵', url: 'https://tiktok.com/@donvitopizza', handle: '@donvitopizza' }
    ]
  };

  // ========== DATOS DEL FORMULARIO ==========
  contactData: ContactInfo = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  subjects: string[] = [
    'Consulta general',
    'Reservación',
    'Pedido especial',
    'Queja o sugerencia',
    'Trabaja con nosotros',
    'Eventos corporativos',
    'Información nutricional',
    'Otro'
  ];

  // ========== ESTADOS DEL FORMULARIO ==========
  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitError: boolean = false;

  // ========== MÉTODOS ==========
  onSubmit() {
    if (this.isFormValid()) {
      this.isSubmitting = true;
      
      // Simular envío del formulario
      setTimeout(() => {
        console.log('Datos enviados:', this.contactData);
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.resetForm();
        
        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }, 2000);
    } else {
      this.submitError = true;
      setTimeout(() => this.submitError = false, 3000);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.contactData.name &&
      this.contactData.email &&
      this.contactData.phone &&
      this.contactData.subject &&
      this.contactData.message
    );
  }

  resetForm() {
    this.contactData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }

  // ========== MÉTODOS DE UTILIDAD ==========
  openWhatsApp() {
    const message = `Hola Don Vito, me gustaría hacer una consulta sobre:`;
    const url = `https://wa.me/${this.pizzeriaInfo.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  openMaps() {
    const address = encodeURIComponent(`${this.pizzeriaInfo.address}, ${this.pizzeriaInfo.city}`);
    window.open(`https://maps.google.com/?q=${address}`, '_blank');
  }

  sendEmail() {
    window.location.href = `mailto:${this.pizzeriaInfo.email}`;
  }

  callPhone(phone: string) {
    window.open(`tel:${phone}`, '_self');
  }

  openSocialMedia(url: string) {
    window.open(url, '_blank');
  }

  // ========== INFORMACIÓN ADICIONAL ==========
  getCurrentStatus(): string {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay(); // 0: Domingo, 1: Lunes, ..., 6: Sábado
    
    if (day === 0) { // Domingo
      return hour >= 12 && hour < 21 ? '🟢 Abierto' : '🔴 Cerrado';
    } else if (day >= 1 && day <= 4) { // Lunes-Jueves
      return hour >= 11 && hour < 22 ? '🟢 Abierto' : '🔴 Cerrado';
    } else { // Viernes-Sábado
      return hour >= 11 && hour < 23 ? '🟢 Abierto' : '🔴 Cerrado';
    }
  }

  isOpenNow(): boolean {
    const status = this.getCurrentStatus();
    return status.includes('Abierto');
  }
}