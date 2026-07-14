import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home.component';
import { ProductosComponent } from './componentes/productos/productos.component';
import { DetalleComponent } from './componentes/detalle/detalle.component';
import { LoginComponent } from './componentes/login/login.component';
import { RegistroComponent } from './componentes/registro/registro.component';
import { RecuperarComponent } from './componentes/recuperar/recuperar.component';
import { PerfilComponent } from './componentes/perfil/perfil.component';
import { PreventasComponent } from './componentes/preventas/preventas.component';
import { CarritoComponent } from './componentes/carrito/carrito.component';
import { AdminDashboardComponent } from './componentes/admin-dashboard/admin-dashboard.component';
import { AdminProductosComponent } from './componentes/admin-productos/admin-productos.component';
import { authGuard, adminGuard } from './guards/auth.guard';

/**
 * Rutas de la aplicación.
 * Las rutas de admin usan 'adminGuard' y el carrito/perfil usan 'authGuard'
 * para restringir el acceso según el rol y la sesión del usuario.
 */
export const routes: Routes = [
  // Públicas
  { path: '', component: HomeComponent },
  { path: 'productos/:categoria', component: ProductosComponent },
  { path: 'detalle/:id', component: DetalleComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'recuperar', component: RecuperarComponent },
  { path: 'preventas', component: PreventasComponent },

  // Requieren sesión iniciada
  { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] },
  { path: 'carrito', component: CarritoComponent, canActivate: [authGuard] },

  // Solo administradores
  { path: 'admin/dashboard', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: 'admin/productos', component: AdminProductosComponent, canActivate: [adminGuard] },

  // Ruta no encontrada
  { path: '**', redirectTo: '' }
];
