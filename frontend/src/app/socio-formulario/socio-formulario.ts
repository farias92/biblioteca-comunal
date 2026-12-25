import { Component, inject, signal, OnInit, input  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Socio } from '../models/socio';
import { SocioApi } from '../services/socio-api';

@Component({
  imports: [FormsModule],
  selector: 'app-socio-formulario',
  styleUrl: './socio-formulario.css',
  templateUrl: './socio-formulario.html',
})
export class SocioFormulario implements OnInit {

  private api = inject(SocioApi);
  private router = inject(Router);

  id = input<string>();

  socio: Omit<Socio, 'id'> = {
    nombre: '',
    telefono: '',
    correo: '',
    activo: true,
    tipoSocio: 'general'
  };

  cargando = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.id();

    if (id) {
      this.cargando.set(true);

      this.api.obtener(id).subscribe({
        next: datos => {
          this.socio = {
            nombre: datos.nombre,
            telefono: datos.telefono,
            correo: datos.correo,
            activo: datos.activo,
            tipoSocio: datos.tipoSocio
          };
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No se pudo obtener el socio.');
          this.cargando.set(false);
        }
      });
    }
  }

  guardarSocio(): void {
    this.error.set(null);

    if (this.socio.nombre.trim() === '' ||
        this.socio.telefono.trim() === '' ||
        this.socio.correo.trim() === '') {
      this.error.set('El nombre, el teléfono y el correo son obligatorios.');
      return;
    }

    if (this.socio.telefono.trim().length < 8 ||
        this.socio.telefono.trim().length > 9) {
      this.error.set('El teléfono debe tener entre 8 y 9 caracteres.');
      return;
    }

    this.cargando.set(true);

    const id = this.id();

    (id
      ? this.api.actualizar(id, this.socio)
      : this.api.crear(this.socio)
    ).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/socios']);
      },
      error: err => {
        this.error.set(err.error?.error ?? 'No se pudo guardar el socio.');
        this.cargando.set(false);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/socios']);
  }
}
