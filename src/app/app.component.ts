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
import { SaludoComponent } from './saludo/saludo.component';

@Component({
  selector: 'app-root',                  // <app-root> en index.html
  standalone: true,                       // Componente independiente (Angular moderno)
  imports: [SaludoComponent],             // Aquí se importan otros componentes que usa la plantilla
  template: `
    <!-- La vista (HTML) del componente raíz -->
    <main>
      <h1>🌱 Mi primera app Angular</h1>

      <!-- Interpolación: {{ }} muestra el valor de la variable "titulo" -->
      <p>{{ titulo }}</p>

      <!-- Event binding: (click) llama al método "cambiarTitulo()" cuando se hace clic -->
      <button (click)="cambiarTitulo()">Cambiar título</button>

      <!-- Property binding: [contador] le pasa el valor al componente hijo -->
      <!-- Event binding: (incrementar) recibe el evento que emite el hijo -->
      <app-saludo
        [contador]="contador()"
        (incrementar)="contadorActualizado($event)">
      </app-saludo>

      <!-- Directiva *ngIf: muestra el bloque solo si la condición es verdadera -->
      @if (contador() >= 3) {
        <p>🎉 ¡Has hecho clic 3 veces o más!</p>
      }
    </main>
  `,
  styles: [`
    main {
      max-width: 700px;
      margin: 40px auto;
      padding: 20px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
    button {
      padding: 8px 16px;
      background: #2e3032;
      color: white;
      border: none;
      border-radius: 4px;
      margin: 10px;
    }
    button:hover { background: #1565c0; }
  `]
})
export class AppComponent {
  // -------- DATOS (estado del componente) --------

  // Con "signal" Angular sabe CUÁNDO cambia el dato y actualiza la vista.
  // Piensa en un signal como una variable "reactiva".
  contador = signal(0);

  titulo = 'Hola, este es tu primer proyecto Angular.';

  // -------- MÉTODOS (comportamiento) --------

  cambiarTitulo() {
    this.titulo = '¡El título ha cambiado! Has hecho clic a las ' + new Date().toLocaleTimeString();
  }

  // Se ejecuta cuando el componente hijo (<app-saludo>) emite el evento "incrementar"
  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }
}
