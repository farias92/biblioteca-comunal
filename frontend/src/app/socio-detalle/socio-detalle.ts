import { Component, OnInit, inject, input, signal  } from '@angular/core';
import { Router } from '@angular/router';
import { Socio } from '../models/socio';
import { SocioApi } from '../services/socio-api';

@Component({
  imports: [],
  selector: 'app-socio-detalle',
  styleUrl: './socio-detalle.css',
  templateUrl: './socio-detalle.html',
})
export class SocioDetalle implements OnInit {

  private api = inject(SocioApi);
  private router = inject(Router);

  id = input.required<string>();
  socio = signal<Socio | null>(null);
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.api.obtener(this.id()).subscribe({
      next: datos => {
        this.socio.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo obtener el socio.');
        this.cargando.set(false);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/socios']);
  }

}
