import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CATEGORIAS } from '../../data/categorias';
import { Categoria } from '../../models/categoria';

/**
 * Pie de página común a toda la aplicación.
 * Recibe del componente raíz el valor y la fecha del dólar observado
 * (obtenidos desde la API) y los muestra.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  categorias: Categoria[] = CATEGORIAS;
  anio: number = new Date().getFullYear();

  /** Valor del dólar observado (viene del AppComponent). */
  @Input() dolarValor: number | null = null;

  /** Fecha del valor del dólar. */
  @Input() dolarFecha: string | null = null;
}
