import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Prestamo } from '../models/prestamo';
import { PrestamoApi } from '../services/prestamo-api';
import { Libro } from '../models/libro';
import { Socio } from '../models/socio';
import { LibroApi } from '../services/libro-api';
import { SocioApi } from '../services/socio-api';

@Component({
  imports: [DatePipe],
  selector: 'app-prestamos',
  styleUrl: './prestamos.css',
  templateUrl: './prestamos.html',
})
export class Prestamos implements OnInit {

  private api = inject(PrestamoApi);
  private libroApi = inject(LibroApi);
  private socioApi = inject(SocioApi);

  prestamos = signal<Prestamo[]>([]);
  libros = signal<Libro[]>([]);
  socios = signal<Socio[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: datos => {
        this.prestamos.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo conectar con el servidor de préstamos.');
        this.cargando.set(false);
      }
    });
    
    this.libroApi.listar().subscribe({
      next: datos => {
        this.libros.set(datos);
      },
      error: () => {
        this.error.set('No se pudieron consultar los libros.');
      }
    });

    this.socioApi.listar().subscribe({
      next: datos => {
        this.socios.set(datos);
      },
      error: () => {
        this.error.set('No se pudieron consultar los socios.');
      }
    });    
  }

  buscarLibro(id: string): string {
    const libro = this.libros().find(libro => libro.id === id);
    return libro ? libro.titulo : 'ID ' + id;
  }

  buscarSocio(id: string): string {
    const socio = this.socios().find(socio => socio.id === id);
    return socio ? socio.nombre : 'ID ' + id;
  }
}
