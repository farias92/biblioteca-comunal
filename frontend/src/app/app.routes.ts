import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Libros } from './libros/libros';
import { Socios } from './socios/socios';
import { LibroDetalle } from './libro-detalle/libro-detalle';
import { LibroFormulario } from './libro-formulario/libro-formulario';
import { NoEncontrado } from './no-encontrado/no-encontrado';
import { SocioDetalle } from './socio-detalle/socio-detalle';
import { SocioFormulario } from './socio-formulario/socio-formulario';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'libros', component: Libros },
  { path: 'socios', component: Socios },
  { path: 'prestamos', loadComponent: () => import('./prestamos/prestamos').then(m => m.Prestamos)},
  { path: 'libros/nuevo', component: LibroFormulario },
  { path: 'libros/:id/editar', component: LibroFormulario },
  { path: 'libros/:id', component: LibroDetalle },
  { path: 'socios/nuevo', component: SocioFormulario },
  { path: 'socios/:id/editar', component: SocioFormulario },
  { path: 'socios/:id', component: SocioDetalle },
  { path: '**', component: NoEncontrado }
];