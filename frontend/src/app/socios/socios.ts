import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Socio } from '../models/socio';
import { SocioApi } from '../services/socio-api';
import { BotonesSocio } from '../botones-socio/botones-socio';


@Component({
  selector: 'app-socios',
  imports: [RouterLink, BotonesSocio],
  templateUrl: './socios.html',
  styleUrl: './socios.css'
})
export class Socios implements OnInit {

  private api = inject(SocioApi);
  private router = inject(Router);

  socios = signal<Socio[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: datos => {
        this.socios.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo conectar con el servidor de socios.');
        this.cargando.set(false);
      }
    });
  }

  mostrarDetalle(id: string): void {
    this.router.navigate(['/socios', id]);
  }

  editarSocio(id: string): void {
    this.router.navigate(['/socios', id, 'editar']);
  }

  eliminarSocio(id: string): void {
    this.error.set(null);
    this.cargando.set(true);

    this.api.eliminar(id).subscribe({
      next: () => {
        this.socios.set(this.socios().filter(socio => socio.id !== id));
        this.cargando.set(false);
      },
      error: err => {
        this.error.set(err.error?.error ?? 'No se pudo eliminar el socio.');
        this.cargando.set(false);
      }
    });
  }

}