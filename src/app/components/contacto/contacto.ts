import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss',
})
export class ContactoComponent {
  contactForm = {
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  };

  submitted = false;

  onSubmit() {
    if (
      !this.contactForm.nombre ||
      !this.contactForm.email ||
      !this.contactForm.mensaje
    ) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    // Simular envío (en producción iría a un backend)
    console.log('Formulario enviado:', this.contactForm);
    this.submitted = true;

    // Limpiar formulario después de 3 segundos
    setTimeout(() => {
      this.contactForm = { nombre: '', email: '', asunto: '', mensaje: '' };
      this.submitted = false;
    }, 3000);
  }
}
