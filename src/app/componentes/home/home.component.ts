import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CATEGORIAS } from '../../data/categorias';
import { Categoria } from '../../models/categoria';

/**
 * Página de inicio.
 * Muestra un banner y la grilla de categorías generada con *ngFor.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  categorias: Categoria[] = CATEGORIAS;
}
