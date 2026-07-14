import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto.service';
import { EstadisticasService } from '../../services/estadisticas.service';
import { CATEGORIAS } from '../../data/categorias';
import { VentasMensuales } from '../../models/ventas-mensuales';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Dashboard del administrador (ruta protegida /admin/dashboard).
 *
 * Muestra estadísticas del catálogo y, además, consume el JSON local de
 * ventas mensuales a través de EstadisticasService (HttpClient) para
 * mostrarlas en tarjetas y en una tabla.
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ClpPipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  // Estadísticas del catálogo.
  totalProductos = 0;
  totalCategorias = CATEGORIAS.length;
  conDescuento = 0;
  valorInventario = 0;

  // Datos del JSON de ventas mensuales.
  ventas?: VentasMensuales;
  totalVendido = 0;
  totalUnidades = 0;

  constructor(
    private productoService: ProductoService,
    private estadisticasService: EstadisticasService
  ) {}

  ngOnInit(): void {
    // Estadísticas del catálogo (GET a la API de productos).
    this.productoService.listar().subscribe(productos => {
      this.totalProductos = productos.length;
      this.conDescuento = productos.filter(p => p.descuento).length;
      this.valorInventario = productos.reduce((suma, p) => suma + p.precio, 0);
    });

    // Ventas mensuales desde el JSON local (HttpClient + subscribe).
    this.estadisticasService.obtenerVentas().subscribe(data => {
      this.ventas = data;
      this.totalVendido = data.ventas.reduce((s, v) => s + v.monto, 0);
      this.totalUnidades = data.ventas.reduce((s, v) => s + v.unidades, 0);
    });
  }
}
