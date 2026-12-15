import { Component } from '@angular/core';
import { negocio } from './datos';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent {
  n = negocio;
  whatsapp = `https://wa.me/${negocio.contacto.whatsapp}?text=${encodeURIComponent('Hola, quiero información')}`;
}
