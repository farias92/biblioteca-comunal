import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Libro } from '../models/libro';
import { LibroApi } from '../services/libro-api';
import { BotonesLibro } from '../botones-libro/botones-libro';
import { DisponibilidadPipe } from '../pipes/disponibilidad-pipe';

@Component({
  selector: 'app-libros',
  imports: [BotonesLibro, DisponibilidadPipe, RouterLink],
  templateUrl: './libros.html',
  styleUrl: './libros.css'
})
export class Libros implements OnInit {

  private api = inject(LibroApi);
  private router = inject(Router);

  libros = signal<Libro[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);
  totalDisponibles = computed(() =>
    this.libros().filter(libro => libro.disponible).length
  );

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: datos => {
        this.libros.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo conectar con el servidor de libros.');
        this.cargando.set(false);
      }
    });
  }

  mostrarDetalle(id: string): void {
    this.router.navigate(['/libros', id]);
  }

  editarLibro(id: string): void {
    this.router.navigate(['/libros', id, 'editar']);
  }
  eliminarLibro(id: string): void {
    this.error.set(null);
    this.cargando.set(true);

    this.api.eliminar(id).subscribe({
      next: () => {
        this.libros.set(this.libros().filter(libro => libro.id !== id));
        this.cargando.set(false);
      },
      error: err => {
        this.error.set(err.error?.error ?? 'No se pudo eliminar el libro.');
        this.cargando.set(false);
      }
    });
  }
}