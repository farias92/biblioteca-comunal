import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Socio } from '../models/socio';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SocioApi {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/socios`;

  listar(): Observable<Socio[]> {
    return this.http.get<Socio[]>(this.url);
  }

  obtener(id: string): Observable<Socio> {
    return this.http.get<Socio>(`${this.url}/${id}`);
  }

  crear(socio: Omit<Socio, 'id'>): Observable<Socio> {
    return this.http.post<Socio>(this.url, socio);
  }

  actualizar(id: string, socio: Omit<Socio, 'id'>): Observable<Socio> {
    return this.http.put<Socio>(`${this.url}/${id}`, socio);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

}