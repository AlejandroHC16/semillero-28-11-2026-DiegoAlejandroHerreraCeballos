// ============================================================
// saludo.component.ts - COMPONENTE HIJO DE EJEMPLO
// ============================================================
// Este componente muestra cómo:
//   - Recibir datos del padre (con @Input)
//   - Enviar eventos al padre (con @Output + EventEmitter)
// ============================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-saludo',                // Se usa como <app-saludo>...</app-saludo>
  standalone: true,
  template: `
    <!-- Recibimos "contador" del padre y lo mostramos -->
    <section>
      <h2>👋 Componente Saludo</h2>
      <p>El contador vale: <strong>{{ contador }}</strong></p>

      <!-- Al hacer clic emitimos un evento al componente padre -->
      <button (click)="sumar()">+1</button>
    </section>
  `,
  styles: [`
    section {
      margin-top: 20px;
      padding: 15px;
      background: #e3f2fd;
      border-radius: 8px;
    }
    button {
      padding: 6px 14px;
      background: #43a047;
      color: white;
      border: none;
      border-radius: 4px;
    }
    button:hover { background: #2e7d32; }
  `]
})
export class SaludoComponent {
  // @Input  -> el PADRE nos manda este dato
  // En el HTML del padre se ve así: <app-saludo [contador]="valor"></app-saludo>
  @Input() contador: number = 0;

  // @Output -> nosotros emitimos un evento hacia el PADRE
  // En el HTML del padre se ve así: <app-saludo (incrementar)="..."></app-saludo>
  @Output() incrementar = new EventEmitter<number>();

  sumar() {
    // Cuando emitimos, el padre recibe el nuevo valor y decide qué hacer.
    this.incrementar.emit(this.contador + 1);
  }
}
