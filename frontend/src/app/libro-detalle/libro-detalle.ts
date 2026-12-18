import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Libro } from '../models/libro';
import { LibroApi } from '../services/libro-api';
import { DisponibilidadPipe } from '../pipes/disponibilidad-pipe';

@Component({
  selector: 'app-libro-detalle',
  imports: [DisponibilidadPipe],
  templateUrl: './libro-detalle.html',
  styleUrl: './libro-detalle.css'
})
export class LibroDetalle implements OnInit {

  private api = inject(LibroApi);
  private router = inject(Router);

  id = input.required<string>();
  libro = signal<Libro | null>(null);
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.api.obtener(Number(this.id())).subscribe({
      next: datos => {
        this.libro.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo obtener el libro.');
        this.cargando.set(false);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/libros']);
  }

}