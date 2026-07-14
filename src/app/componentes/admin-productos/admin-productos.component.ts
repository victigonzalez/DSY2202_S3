import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Juego } from '../../models/juego';
import { Categoria } from '../../models/categoria';
import { CATEGORIAS } from '../../data/categorias';
import { ProductoService } from '../../services/producto.service';
import { ClpPipe } from '../../pipes/clp.pipe';

/**
 * Gestión de productos / inventario (ruta protegida para admin).
 *
 * Realiza el CRUD completo contra la API REST mediante ProductoService:
 * - GET    para listar los productos.
 * - POST   para crear.
 * - PUT    para actualizar.
 * - DELETE para eliminar.
 */
@Component({
  selector: 'app-admin-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, ClpPipe],
  templateUrl: './admin-productos.component.html',
  styleUrl: './admin-productos.component.css'
})
export class AdminProductosComponent implements OnInit {
  productos: Juego[] = [];
  categorias: Categoria[] = CATEGORIAS;

  /** Producto en edición/creación, enlazado al formulario con ngModel. */
  modelo: Juego = this.nuevoModelo();
  editando = false;
  error = '';   // mensaje de validación
  aviso = '';   // mensaje de confirmación (creado/actualizado/eliminado)

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.refrescar();
  }

  /** GET: vuelve a leer la lista de productos desde la API. */
  refrescar(): void {
    this.productoService.listar().subscribe({
      next: data => this.productos = data,
      error: () => this.error = 'No se pudo conectar con la API. ¿Ejecutaste "npm run api"?'
    });
  }

  /** Modelo vacío para crear un producto nuevo (sin imagen automática). */
  private nuevoModelo(): Juego {
    return {
      id: 0,
      nombre: '',
      categoria: 'estrategia',
      descripcion: '',
      precio: 0,
      jugadores: '',
      duracion: '',
      imagen: ''
    };
  }

  /** Carga un producto en el formulario para editarlo. */
  editar(producto: Juego): void {
    this.modelo = { ...producto };
    this.editando = true;
    this.error = '';
    this.aviso = '';
  }

  /** Valida y guarda: POST si es nuevo, PUT si se está editando. */
  guardar(): void {
    if (this.modelo.nombre.trim() === '') {
      this.error = 'El nombre es obligatorio.';
      return;
    }
    if (this.modelo.precio === null || this.modelo.precio === undefined) {
      this.error = 'El precio es obligatorio.';
      return;
    }
    if (this.modelo.precio < 0) {
      this.error = 'El precio no puede ser negativo.';
      return;
    }
    this.error = '';

    if (this.editando) {
      // PUT: actualizar
      this.productoService.actualizar(this.modelo).subscribe(() => {
        this.aviso = '✅ Producto actualizado correctamente.';
        this.cancelar();
        this.refrescar();
      });
    } else {
      // POST: crear
      this.productoService.agregar(this.modelo).subscribe(() => {
        this.aviso = '✅ Producto creado correctamente.';
        this.cancelar();
        this.refrescar();
      });
    }
  }

  /** DELETE: elimina un producto. */
  eliminar(id: number): void {
    this.productoService.eliminar(id).subscribe(() => {
      this.aviso = '🗑️ Producto eliminado.';
      this.refrescar();
    });
  }

  /** Limpia el formulario y sale del modo edición. */
  cancelar(): void {
    this.modelo = this.nuevoModelo();
    this.editando = false;
    this.error = '';
  }
}
