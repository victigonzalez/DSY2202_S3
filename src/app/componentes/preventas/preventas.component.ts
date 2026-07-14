import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PreventasService } from '../../services/preventas.service';
import { PreventasData } from '../../models/preventa';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Página pública de preventas (ruta /preventas).
 * Consume el JSON publicado a través de PreventasService (HttpClient)
 * y muestra las preventas en tarjetas con *ngFor.
 */
@Component({
  selector: 'app-preventas',
  standalone: true,
  imports: [CommonModule, ClpPipe],
  templateUrl: './preventas.component.html',
  styleUrl: './preventas.component.css'
})
export class PreventasComponent implements OnInit {
  datos?: PreventasData;
  cargando = true;
  error = false;

  constructor(private preventasService: PreventasService) {}

  ngOnInit(): void {
    // Consumimos el JSON y nos suscribimos al Observable.
    this.preventasService.obtenerPreventas().subscribe({
      next: data => {
        this.datos = data;
        this.cargando = false;
      },
      error: () => {
        this.error = true;
        this.cargando = false;
      }
    });
  }
}
