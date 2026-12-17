import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Libro } from '../models/libro';
import { LibroApi } from '../services/libro-api';

@Component({
  selector: 'app-libros',
  imports: [RouterLink],
  templateUrl: './libros.html',
  styleUrl: './libros.css'
})
export class Libros implements OnInit {

  private api = inject(LibroApi);

  libros = signal<Libro[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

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

}