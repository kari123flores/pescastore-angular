import { Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { DetalleProductoComponent } from './pages/detalle-producto/detalle-producto.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { RecuperarComponent } from './pages/recuperar/recuperar.component';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { CarritoComponent } from './pages/carrito/carrito.component';
import { HistorialComponent } from './pages/historial/historial.component';
import { CompraExitosaComponent } from './pages/compra-exitosa/compra-exitosa.component';
import { AdminComponent } from './pages/admin/admin.component';

export const routes: Routes = [

  { path: '', component: InicioComponent },

  { path: 'productos', component: ProductosComponent },

  { path: 'detalle/:id', component: DetalleProductoComponent },

  { path: 'login', component: LoginComponent },

  { path: 'registro', component: RegistroComponent },

  { path: 'recuperar', component: RecuperarComponent },

  { path: 'perfil', component: PerfilComponent },

  { path: 'carrito', component: CarritoComponent },

  { path: 'historial', component: HistorialComponent },

  { path: 'compra-exitosa', component: CompraExitosaComponent },

  { path: 'admin', component: AdminComponent },

  { path: '**', redirectTo: '' }

];