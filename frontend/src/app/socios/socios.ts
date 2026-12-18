import { Component, OnInit, inject, signal } from '@angular/core';
import { Socio } from '../models/socio';
import { SocioApi } from '../services/socio-api';

@Component({
  selector: 'app-socios',
  imports: [],
  templateUrl: './socios.html',
  styleUrl: './socios.css'
})
export class Socios implements OnInit {

  private api = inject(SocioApi);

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

}