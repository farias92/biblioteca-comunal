import { Component, inject, signal, OnInit, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Libro } from '../models/libro';
import { LibroApi } from '../services/libro-api';

@Component({
  imports: [FormsModule],
  selector: 'app-libro-formulario',
  styleUrl: './libro-formulario.css',
  templateUrl: './libro-formulario.html',
})
export class LibroFormulario implements OnInit {
  
  private api = inject(LibroApi);
  private router = inject(Router);

  id = input<string>();

  libro: Omit<Libro, 'id'> = {
    titulo: '',
    autor: '',
    disponible: true
  };

  cargando = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    if (this.id()) {
      this.cargando.set(true);

      this.api.obtener(Number(this.id())).subscribe({
        next: datos => {
          this.libro = {
            titulo: datos.titulo,
            autor: datos.autor,
            disponible: datos.disponible
          };
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No se pudo obtener el libro.');
          this.cargando.set(false);
        }
      });
    }
  }

  guardarLibro(): void {
    this.error.set(null);

    if (this.libro.titulo.trim() === '' || this.libro.autor.trim() === '') {
      this.error.set('El título y el autor son obligatorios.');
      return;
    }

    this.cargando.set(true);

    (this.id()
      ? this.api.actualizar(Number(this.id()), this.libro)
      : this.api.crear(this.libro)
    ).subscribe({
        
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/libros']);
      },
      error: () => {
        this.error.set('No se pudo guardar el libro.');
        this.cargando.set(false);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/libros']);
  }
}