// ============================================================
// app.component.ts - COMPONENTE RAÍZ
// ============================================================
// Un componente es un bloque reutilizable de UI con tres partes:
//   1) Lógica (este archivo .ts) -> datos y comportamiento
//   2) Vista (template HTML)      -> lo que se ve en pantalla
//   3) Estilo (CSS)              -> cómo se ve
//
// El @Component({...}) "decora" la clase y le dice a Angular:
//   - selector: nombre de la etiqueta HTML (<app-root>)
//   - standalone: este componente se usa solo (no necesita módulos)
//   - template: HTML inline (también podría ser un archivo aparte)
//   - styles:   CSS inline (también podría ser un archivo aparte)
// ============================================================


import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './saludo/saludo.component';
import { ListaComponent } from './lista/lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, SaludoComponent, ListaComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  contador = signal(0);

  titulo = 'Hola, este es mi primer proyecto Angular.';

  colorFondo = '#95f8ff';

  lista = [
    'Aprender Angular',
    'Crear componentes',
    'Desarrollar mi primera aplicación'
  ];

  incrementar() {
    this.contador.update(valor => valor + 1);
  }

  reiniciar() {
    this.contador.set(0);
  }

  cambiarColor() {
    this.colorFondo = this.colorFondo === '#ffffff'
      ? '#ffffff'
      : '#ffffff';
  }

}
