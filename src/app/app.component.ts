import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './componentes/navbar/navbar.component';
import { FooterComponent } from './componentes/footer/footer.component';
import { TipoCambioService } from './services/tipo-cambio.service';

/**
 * Componente raíz de la aplicación.
 * Estructura común: navbar + contenido (router-outlet) + footer.
 *
 * Además consume la API real del dólar (mindicador.cl) mediante
 * TipoCambioService, procesa el valor y la fecha, y los pasa al footer.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'La Taberna del Dado';

  // Valor y fecha del dólar que se pasan al footer.
  dolarValor: number | null = null;
  dolarFecha: string | null = null;

  constructor(private tipoCambio: TipoCambioService) {}

  ngOnInit(): void {
    // Consumimos la API del dólar y procesamos el primer valor de la serie.
    this.tipoCambio.obtenerDolar().subscribe({
      next: data => {
        if (data.serie && data.serie.length > 0) {
          this.dolarValor = data.serie[0].valor;
          // Convertimos la fecha ISO a formato local chileno (solo la fecha).
          this.dolarFecha = new Date(data.serie[0].fecha).toLocaleDateString('es-CL');
        }
      },
      error: () => {
        // Si la API no responde (sin internet), el footer simplemente no lo muestra.
        this.dolarValor = null;
      }
    });
  }
}
